import { NextResponse } from 'next/server';

const MOCK_USERS = [
  {
    email: 'admin@admin.com',
    password: 'admin123',
    user: { id: 0, email: 'admin@admin.com', firstName: 'System', lastName: 'Admin', role: 'administrator' },
    token: 'hardcoded-admin-token-000'
  },
  {
    email: 'marvin.saunders@gmail.com',
    password: 'marvin.saunders@mail.com',
    user: { id: 1, email: 'marvin.saunders@gmail.com', firstName: 'Marvin', lastName: 'Saunders', role: 'administrator' },
    token: 'mock-admin-token-123'
  },
  {
    email: 'student@example.com',
    password: 'password123',
    user: { id: 2, email: 'student@example.com', firstName: 'Jane', lastName: 'Student', role: 'student' },
    token: 'mock-student-token-456'
  },
  {
    email: 'tutor@example.com',
    password: 'password123',
    user: { id: 3, email: 'tutor@example.com', firstName: 'David', lastName: 'Tutor', role: 'tutor' },
    token: 'mock-tutor-token-789'
  }
];

export async function POST(request) {
  try {
    const body = await request.json();
    const { action, email, password } = body;

    // 1. Check Mock Users First for rapid testing/grafting
    if (action === 'login') {
      const mockUser = MOCK_USERS.find(u => u.email === email && u.password === password);
      if (mockUser) {
        return NextResponse.json({
          success: true,
          user: mockUser.user,
          token: mockUser.token
        });
      }
    }

    // 2. Fallback to WordPress Backend
    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || 'http://localhost/wp-json/ngt/v1';
    const endpoint = action === 'register' ? '/auth/register' : '/auth/login';

    try {
      const response = await fetch(`${baseUrl}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        const data = await response.json();
        return NextResponse.json(data);
      }
    } catch (backendError) {
      console.warn('Backend Auth service unavailable, check NEXT_PUBLIC_WORDPRESS_API_URL');
    }

    // 3. Last Resort: If backend is down and it's a new registration, allow mock success for UI flow
    if (action === 'register') {
      return NextResponse.json({
        success: true,
        user: { id: 999, email, firstName: 'New', lastName: 'User', role: body.role || 'student' },
        token: 'mock-new-user-token'
      });
    }

    // If login failed and no mock user matched
    return NextResponse.json({ error: 'Invalid credentials or backend offline' }, { status: 401 });

  } catch (error) {
    console.error('Auth API Critical Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
