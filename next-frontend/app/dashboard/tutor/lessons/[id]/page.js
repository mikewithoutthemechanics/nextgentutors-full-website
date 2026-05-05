'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Background3D from '@/components/Background3D';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function TutorLessonViewer() {
  const pathname = usePathname();
  const lessonId = pathname.split('/').pop();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you'd fetch lesson content from WordPress MasterStudy LMS
    // fetch(`/api/lessons/${lessonId}`)
    setTimeout(() => {
      setLesson({
        id: lessonId,
        title: "Advanced Mechanics - Forces & Motion",
        student: "Jason L.",
        duration: "60 mins",
        materials: ["Forces_Worksheet.pdf", "Mechanics_Notes.pptx"],
        streamUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Mock stream
      });
      setLoading(false);
    }, 1000);
  }, [lessonId]);

  if (loading) return <div className="loading-overlay">Loading Lesson...</div>;

  return (
    <main className="app-container">
      <Background3D />
      <Navbar />
      
      <section style={{ paddingTop: '120px', paddingBottom: '60px' }}>
        <div className="container">
          <motion.div 
            className="glass"
            style={{ padding: '32px', borderRadius: '24px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <div>
                <span className="badge">Tutor Session</span>
                <h1 style={{ fontSize: '2.5rem', marginTop: '12px' }}>{lesson.title}</h1>
                <p style={{ color: 'var(--text-muted)' }}>Student: {lesson.student} • ID: {lesson.id}</p>
              </div>
              <button className="btn btn-primary">End Session</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
              {/* Main Stream Area */}
              <div className="glass" style={{ aspectRatio: '16/9', overflow: 'hidden', position: 'relative' }}>
                <iframe 
                  width="100%" 
                  height="100%" 
                  src={lesson.streamUrl} 
                  title="Lesson Stream" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>

              {/* Sidebar: Controls & Materials */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div className="glass" style={{ padding: '24px' }}>
                  <h3 style={{ marginBottom: '16px' }}>Teaching Controls</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <button className="glass" style={{ padding: '12px', textAlign: 'left', width: '100%', color: 'white' }}>🎙️ Mute Microphone</button>
                    <button className="glass" style={{ padding: '12px', textAlign: 'left', width: '100%', color: 'white' }}>📹 Stop Camera</button>
                    <button className="glass" style={{ padding: '12px', textAlign: 'left', width: '100%', color: 'white' }}>🖥️ Share Screen</button>
                  </div>
                </div>

                <div className="glass" style={{ padding: '24px' }}>
                  <h3 style={{ marginBottom: '16px' }}>Lesson Materials</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {lesson.materials.map((file, i) => (
                      <div key={i} className="glass" style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.9rem' }}>{file}</span>
                        <button style={{ background: 'none', border: 'none', color: 'var(--primary-light)', cursor: 'pointer' }}>Download</button>
                      </div>
                    ))}
                    <button className="btn btn-outline" style={{ width: '100%', marginTop: '8px' }}>+ Upload Material</button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
