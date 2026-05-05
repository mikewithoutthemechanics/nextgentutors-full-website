<?php
/**
 * E2E Verification Test for NextGen Tutors Platform.
 */

// Load WordPress context safely
if ( ! defined( 'ABSPATH' ) ) {
	$path = __DIR__;
	while ( ! file_exists( $path . '/wp-load.php' ) ) {
		$path = dirname( $path );
		if ( $path === '/' || $path === '\\' ) {
			die( "Could not find wp-load.php" );
		}
	}
	require_once $path . '/wp-load.php';
}

// Mock wp_mail to prevent timeouts in local docker
add_filter( 'pre_wp_mail', '__return_true' );

echo "========================================\n";
echo "Starting E2E Platform Test\n";
echo "========================================\n\n";

$results = [];

function assert_test( $name, $condition ) {
	global $results;
	$status = $condition ? "✅ PASS" : "❌ FAIL";
	echo str_pad( "[$status]", 10 ) . " $name\n";
	$results[] = $condition;
}

global $wpdb;

echo "Executing Step 1: Create Mock Tutor...\n";
// 1. Create Mock Tutor
$tutor_email = 'e2e_tutor_' . time() . '@test.com';
$tutor_id = wp_insert_user( [
	'user_login' => 'e2e_tutor',
	'user_pass'  => wp_generate_password(),
	'user_email' => $tutor_email,
	'role'       => 'ngt_pending_tutor'
] );

assert_test( "Create pending tutor user", ! is_wp_error( $tutor_id ) );

$tutor_post_id = wp_insert_post( [
	'post_title'  => 'E2E Tutor Profile',
	'post_type'   => 'tutor_profile',
	'post_status' => 'pending',
	'post_author' => $tutor_id
] );

assert_test( "Create tutor profile post", ! is_wp_error( $tutor_post_id ) && $tutor_post_id > 0 );

echo "Executing Step 2: Verify Tutor...\n";
// 2. Verify Tutor (Triggers Automation)
update_post_meta( $tutor_post_id, '_ngt_verification_status', 'verified' );
do_action( 'ngt_tutor_verified', $tutor_post_id );

$tutor_user = get_userdata( $tutor_id );
assert_test( "Tutor verification role change", in_array( 'ngt_tutor', $tutor_user->roles ) );

echo "Executing Step 3: Create Mock Student...\n";
// 3. Create Mock Student
$student_email = 'e2e_student_' . time() . '@test.com';
$student_id = wp_insert_user( [
	'user_login' => 'e2e_student',
	'user_pass'  => wp_generate_password(),
	'user_email' => $student_email,
	'role'       => 'ngt_student'
] );

assert_test( "Create student user", ! is_wp_error( $student_id ) );

echo "Executing Step 4: Test Financial Split Logic...\n";
// 4. Test Financial Split Logic Directly
$amount = 1000;
$split = NextGen_Tutors_Finance::calculate_earnings( $amount );
assert_test( "Finance split calculation (85/15)", $split['tutor'] === 850.0 && $split['platform'] === 150.0 );

echo "Executing Step 5: Simulate Booking Earnings Log...\n";
// 5. Simulate Booking Earnings Log
$mock_booking_id = 99999;
$wpdb->insert(
	$wpdb->prefix . 'ngt_earnings',
	[
		'tutor_id'       => $tutor_id,
		'booking_id'     => $mock_booking_id,
		'amount'         => $amount,
		'platform_fee'   => $split['platform'],
		'tutor_amount'   => $split['tutor'],
		'status'         => 'pending',
		'created_at'     => current_time( 'mysql' ),
	]
);
$earning_id = $wpdb->insert_id;
assert_test( "Earnings record created", $earning_id > 0 );

// Update tutor balance directly for payout test
update_user_meta( $tutor_id, '_ngt_balance', $split['tutor'] );

echo "Executing Step 6: Test Rating & Bonus Logic...\n";
// 6. Test Rating & Bonus Logic
$wpdb->insert(
	$wpdb->prefix . 'ngt_ratings',
	[
		'tutor_id'   => $tutor_id,
		'student_id' => $student_id,
		'rating'     => 5,
		'review'     => 'Excellent!',
		'created_at' => current_time( 'mysql' ),
	]
);

do_action( 'ngt_rating_submitted', $tutor_id, $student_id, 5 );

$avg_rating = get_user_meta( $tutor_id, '_ngt_avg_rating', true );
assert_test( "Average rating calculation", (float) $avg_rating === 5.0 );

$bonus_eligible = get_user_meta( $tutor_id, '_ngt_rating_bonus_eligible', true );
assert_test( "High rating bonus eligibility trigger", $bonus_eligible === 'yes' );

echo "Executing Step 7: Test Payout Generation...\n";
// 7. Test Payout Generation
NextGen_Tutors_Finance::generate_monthly_payouts();

$payout = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}ngt_payouts WHERE tutor_id = %d ORDER BY id DESC LIMIT 1", $tutor_id ) );
assert_test( "Monthly payout record generation", $payout && $payout->amount > 0 );

if ( $payout ) {
	// The payout should be the tutor's balance ($850) + 5% bonus ($42.50) = $892.50
	assert_test( "Payout amount includes 5% rating bonus", (float) $payout->amount === 892.50 );
	assert_test( "Tutor balance reset to 0 after payout", (float) get_user_meta( $tutor_id, '_ngt_balance', true ) === 0.0 );
	assert_test( "Earnings marked as completed", $wpdb->get_var( $wpdb->prepare( "SELECT status FROM {$wpdb->prefix}ngt_earnings WHERE id = %d", $earning_id ) ) === 'completed' );
}

echo "Executing Step 8: Test No-Show Penalty...\n";
// 8. Test No-Show Penalty
do_action( 'ngt_session_no_show_tutor', $tutor_id, $mock_booking_id );
$strikes = (int) get_user_meta( $tutor_id, '_ngt_no_show_strikes', true );
$balance = (float) get_user_meta( $tutor_id, '_ngt_balance', true );
assert_test( "No-show strike incremented", $strikes === 1 );
assert_test( "No-show penalty applied (balance deducted)", $balance < 0 ); // It deducts 50 (default) since no hourly_rate meta exists for mock booking.

// 9. Cleanup Mock Data
echo "\nCleaning up test data...\n";
wp_delete_post( $tutor_post_id, true );
wp_delete_user( $tutor_id );
wp_delete_user( $student_id );
$wpdb->delete( $wpdb->prefix . 'ngt_earnings', [ 'tutor_id' => $tutor_id ] );
$wpdb->delete( $wpdb->prefix . 'ngt_ratings', [ 'tutor_id' => $tutor_id ] );
$wpdb->delete( $wpdb->prefix . 'ngt_payouts', [ 'tutor_id' => $tutor_id ] );

echo "\n========================================\n";
$passed = count( array_filter( $results ) );
$total  = count( $results );
echo "Test Run Complete: $passed / $total passed.\n";
echo "========================================\n";
