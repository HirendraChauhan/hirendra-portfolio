'use client'

import React from 'react'

export default function Portfolio() {
  const gradientStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    minHeight: '100vh'
  }

  const glassmorphicStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
  }

  const navStyle = {
    position: 'fixed' as const,
    top: 0,
    width: '100%',
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(15px)',
    WebkitBackdropFilter: 'blur(15px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
    zIndex: 1000,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
  }

  const heroPatternStyle = {
    position: 'absolute' as const,
    inset: 0,
    backgroundImage: `
      radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 2px, transparent 2px),
      radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 2px, transparent 2px),
      radial-gradient(circle at 40% 80%, rgba(255,255,255,0.1) 2px, transparent 2px)
    `,
    backgroundSize: '100px 100px, 150px 150px, 120px 120px',
    animation: 'float 20s infinite linear'
  }

  return (
    <div style={gradientStyle}>
      {/* Navigation */}
      <nav style={navStyle}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
            <div style={{ fontWeight: '600', color: '#111827', fontSize: '18px' }}>
              Hirendra Chauhan
            </div>
            <div style={{ display: 'flex', gap: '32px' }}>
              <a href="#expertise" style={{ color: '#6b7280', textDecoration: 'none', fontWeight: '500', padding: '8px 16px', borderRadius: '8px', transition: 'all 0.3s' }}>
                Expertise
              </a>
              <a href="#experience" style={{ color: '#6b7280', textDecoration: 'none', fontWeight: '500', padding: '8px 16px', borderRadius: '8px', transition: 'all 0.3s' }}>
                Experience
              </a>
              <a href="#projects" style={{ color: '#6b7280', textDecoration: 'none', fontWeight: '500', padding: '8px 16px', borderRadius: '8px', transition: 'all 0.3s' }}>
                Projects
              </a>
              <a href="#contact" style={{ color: '#6b7280', textDecoration: 'none', fontWeight: '500', padding: '8px 16px', borderRadius: '8px', transition: 'all 0.3s' }}>
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ paddingTop: '80px', paddingBottom: '64px', position: 'relative', overflow: 'hidden' }}>
        <div style={heroPatternStyle}></div>

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10, textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '12px 24px',
            marginBottom: '24px',
            fontSize: '14px',
            fontWeight: '500',
            color: '#1e40af',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            borderRadius: '50px',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
          }}>
            🧠 AI Architect & Technical Lead
          </div>

          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            fontWeight: '700',
            color: 'white',
            marginBottom: '24px',
            lineHeight: '1.1',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            I architect AI systems that{' '}
            <span style={{
              background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              display: 'inline-block'
            }}>
              scale in production
            </span>
          </h1>

          <p style={{
            fontSize: '20px',
            color: 'rgba(255, 255, 255, 0.9)',
            maxWidth: '768px',
            margin: '0 auto 32px',
            lineHeight: '1.6'
          }}>
            Building enterprise-grade AI platforms from autonomous agents to RAG pipelines.
            14+ years turning complex technical challenges into scalable solutions at companies like Siemens.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', marginBottom: '48px' }}>
            <a
              href="#projects"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '16px 32px',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                color: '#1f2937',
                fontWeight: '600',
                borderRadius: '12px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                textDecoration: 'none',
                transition: 'all 0.3s',
                minWidth: '180px',
                justifyContent: 'center'
              }}
            >
              View My Work →
            </a>
            <a
              href="#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '16px 32px',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                color: 'white',
                fontWeight: '600',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                textDecoration: 'none',
                transition: 'all 0.3s',
                minWidth: '180px',
                justifyContent: 'center'
              }}
            >
              Let's Connect ↗
            </a>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '24px', color: 'rgba(255, 255, 255, 0.8)' }}>
            <span>📍 Fredericton, NB</span>
            <div style={{ width: '4px', height: '4px', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '50%' }}></div>
            <span>✉️ chauhan.hirenda@gmail.com</span>
            <div style={{ width: '4px', height: '4px', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '50%' }}></div>
            <span>📞 +1-506-230-2198</span>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section style={{ paddingBottom: '64px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            {[
              { icon: '📈', number: '14+', label: 'Years of Technical Leadership' },
              { icon: '🎯', number: '99.9%', label: 'System Availability Maintained' },
              { icon: '🏆', number: '2', label: 'Innovation Awards Won' },
              { icon: '💾', number: 'Millions', label: 'Events Processed Daily' }
            ].map((metric, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  borderRadius: '16px',
                  padding: '24px',
                  textAlign: 'center' as const,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  transition: 'all 0.3s'
                }}
              >
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{metric.icon}</div>
                <div style={{ fontSize: '32px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>{metric.number}</div>
                <div style={{ color: '#6b7280', fontWeight: '500' }}>{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" style={{ padding: '64px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{...glassmorphicStyle, padding: '32px'}}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontSize: '36px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Professional Experience</h2>
              <div style={{ width: '64px', height: '4px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', margin: '0 auto 24px', borderRadius: '4px' }}></div>
              <p style={{ fontSize: '20px', color: '#6b7280', maxWidth: '768px', margin: '0 auto' }}>
                14+ years of progressive leadership in enterprise software development and AI innovation
              </p>
            </div>

            <div style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto' }}>
              {/* Current Role - Siemens */}
              <div style={{ position: 'relative', paddingBottom: '48px', paddingLeft: '96px' }}>
                <div style={{
                  position: 'absolute' as const,
                  left: 0,
                  top: 0,
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  color: 'white',
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                  zIndex: 10
                }}>
                  🧠
                </div>
                <div style={{
                  position: 'absolute' as const,
                  left: '32px',
                  top: '64px',
                  bottom: '-32px',
                  width: '2px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}></div>

                <div style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '16px',
                  padding: '32px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <div>
                      <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Lead Software Developer</h3>
                      <p style={{ color: '#2563eb', fontWeight: '500', fontSize: '16px' }}>Siemens | Fredericton, NB</p>
                    </div>
                    <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Oct 2021 – Present</div>
                  </div>

                  <p style={{ color: '#6b7280', fontStyle: 'italic', marginBottom: '24px', fontSize: '15px' }}>
                    <strong>Key Projects:</strong> Charging as a Service (CaaS) - Cloud-native subscription-based EV charging platform;
                    Distributed Energy Management System (DEMS) - Enterprise utility platform for managing distributed energy resources
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '24px' }}>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>AI & Enterprise Architecture</h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#6b7280' }}>
                        <li style={{ marginBottom: '8px' }}>• Built MCP server from scratch for LLM-enterprise integration</li>
                        <li style={{ marginBottom: '8px' }}>• Implemented ReAct agents with structured reasoning workflows</li>
                        <li style={{ marginBottom: '8px' }}>• Designed hybrid AI + cloud-native architectures</li>
                        <li style={{ marginBottom: '8px' }}>• Led production-grade RAG pipeline implementations</li>
                      </ul>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>Technical Leadership & Impact</h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#6b7280' }}>
                        <li style={{ marginBottom: '8px' }}>• Maintained 99.9% system availability across distributed services</li>
                        <li style={{ marginBottom: '8px' }}>• Led end-to-end SDLC for cloud-native SaaS platforms</li>
                        <li style={{ marginBottom: '8px' }}>• Accelerated development velocity by 40% using AI-assisted workflows</li>
                        <li style={{ marginBottom: '8px' }}>• Designed observability systems for AI agent monitoring</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>CaaS & DEMS Platform Details</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                      <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '16px', borderRadius: '8px' }}>
                        <strong style={{ color: '#2563eb' }}>🔋 Charging as a Service (CaaS)</strong>
                        <p style={{ fontSize: '14px', marginTop: '8px', color: '#6b7280' }}>
                          Turnkey EV charging solutions with real-time monitoring, session management,
                          and event-driven microservices for scalable infrastructure operations
                        </p>
                      </div>
                      <div style={{ background: 'rgba(34, 197, 94, 0.1)', padding: '16px', borderRadius: '8px' }}>
                        <strong style={{ color: '#22c55e' }}>⚡ Distributed Energy Management (DEMS)</strong>
                        <p style={{ fontSize: '14px', marginTop: '8px', color: '#6b7280' }}>
                          Smart grid platform managing solar, storage, and smart meters with real-time data ingestion,
                          grid optimization, and energy analytics through scalable event-driven architecture
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Previous Role - Siemens India */}
              <div style={{ position: 'relative', paddingBottom: '48px', paddingLeft: '96px' }}>
                <div style={{
                  position: 'absolute' as const,
                  left: 0,
                  top: 0,
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  color: 'white',
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                  zIndex: 10
                }}>
                  💾
                </div>
                <div style={{
                  position: 'absolute' as const,
                  left: '32px',
                  top: '64px',
                  bottom: '-32px',
                  width: '2px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                }}></div>

                <div style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '16px',
                  padding: '32px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <div>
                      <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Module Lead</h3>
                      <p style={{ color: '#2563eb', fontWeight: '500', fontSize: '16px' }}>Siemens | Noida, India</p>
                    </div>
                    <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Dec 2016 – Oct 2021</div>
                  </div>

                  <p style={{ color: '#6b7280', fontStyle: 'italic', marginBottom: '24px', fontSize: '15px' }}>
                    <strong>Key Project:</strong> Siemens EnergyIP - Advanced utility platform (MDMS) enabling smart grid capabilities
                    through large-scale meter data processing and distributed energy resource management
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>Enterprise Scale Engineering</h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#6b7280' }}>
                        <li style={{ marginBottom: '8px' }}>• Processed millions of smart meter events in near real-time</li>
                        <li style={{ marginBottom: '8px' }}>• Built event-driven workflows with Apache Cassandra</li>
                        <li style={{ marginBottom: '8px' }}>• Integrated SOAP/REST services for enterprise systems</li>
                        <li style={{ marginBottom: '8px' }}>• Led module delivery from analysis to QE handoff</li>
                      </ul>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>Architecture & Team Impact</h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#6b7280' }}>
                        <li style={{ marginBottom: '8px' }}>• Designed scalable backend services for distributed systems</li>
                        <li style={{ marginBottom: '8px' }}>• Collaborated with architects on fault-tolerant designs</li>
                        <li style={{ marginBottom: '8px' }}>• Managed team of 8-12 engineers across utility domain</li>
                        <li style={{ marginBottom: '8px' }}>• Delivered production fixes for complex customer issues</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Earlier Experience */}
              <div style={{ position: 'relative', paddingLeft: '96px' }}>
                <div style={{
                  position: 'absolute' as const,
                  left: 0,
                  top: 0,
                  width: '64px',
                  height: '64px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  color: 'white',
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                  zIndex: 10
                }}>
                  💻
                </div>

                <div style={{
                  background: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '16px',
                  padding: '32px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <div>
                      <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Senior Software Engineer</h3>
                      <p style={{ color: '#2563eb', fontWeight: '500', fontSize: '16px' }}>Ciena & Sopra | India</p>
                    </div>
                    <div style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>July 2011 – Dec 2016</div>
                  </div>

                  <p style={{ marginBottom: '16px', color: '#6b7280', fontSize: '15px' }}>
                    Progressive roles developing enterprise applications for telecommunications (Ciena) and
                    aerospace (Airbus/Sopra). Built network monitoring systems, XML processing applications,
                    and mentored junior developers across multiple domains.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>Technical Contributions</h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#6b7280' }}>
                        <li style={{ marginBottom: '8px' }}>• Network element monitoring systems</li>
                        <li style={{ marginBottom: '8px' }}>• Aircraft documentation generation (SGML/XML)</li>
                        <li style={{ marginBottom: '8px' }}>• Java Swing desktop applications</li>
                      </ul>
                    </div>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>Leadership & Process</h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: '#6b7280' }}>
                        <li style={{ marginBottom: '8px' }}>• Technical ownership of critical work packages</li>
                        <li style={{ marginBottom: '8px' }}>• Client interaction and requirements clarification</li>
                        <li style={{ marginBottom: '8px' }}>• Team mentorship and knowledge transfer</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Expertise */}
      <section id="expertise" style={{ padding: '64px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{...glassmorphicStyle, padding: '32px'}}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontSize: '36px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Four Pillars of Technical Expertise</h2>
              <div style={{ width: '64px', height: '4px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', margin: '0 auto 24px', borderRadius: '4px' }}></div>
              <p style={{ fontSize: '20px', color: '#6b7280', maxWidth: '768px', margin: '0 auto' }}>
                Distinct yet complementary domains where I deliver enterprise-scale impact
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
              {/* AI Architecture */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(239, 246, 255, 0.9) 0%, rgba(219, 234, 254, 0.9) 100%)',
                borderRadius: '16px',
                padding: '32px',
                border: '1px solid rgba(191, 219, 254, 0.5)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap' }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: '20px',
                    marginBottom: '16px',
                    fontSize: '40px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
                  }}>
                    🧠
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>AI Architecture & Design</h3>
                    <p style={{ color: '#2563eb', fontWeight: '500', fontSize: '18px', marginBottom: '12px' }}>Strategic AI System Design</p>
                    <p style={{ color: '#6b7280', marginBottom: '24px', lineHeight: '1.6' }}>
                      Leading enterprise AI transformation from concept to production
                    </p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Core AI Competencies</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {[
                        { title: 'Production LLM Applications', desc: 'Enterprise-grade autonomous agents, reasoning systems' },
                        { title: 'RAG Architecture Design', desc: 'Vector search, semantic retrieval, grounding systems' },
                        { title: 'Model Context Protocol (MCP)', desc: 'Tool orchestration, secure function execution' },
                        { title: 'ReAct Agents with LangGraph', desc: 'Structured reasoning, multi-step workflows' }
                      ].map((competency, index) => (
                        <li key={`ai-comp-${index}`} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '12px'
                        }}>
                          <span style={{ color: '#2563eb', marginRight: '12px', fontWeight: '700', fontSize: '18px', marginTop: '2px' }}>▸</span>
                          <div>
                            <strong style={{ color: '#111827', display: 'block', marginBottom: '4px', fontSize: '14px' }}>{competency.title}</strong>
                            <span style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.4' }}>{competency.desc}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Platforms & Technologies</h4>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827', display: 'block', marginBottom: '8px' }}>AI Platforms</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['AWS Bedrock', 'Claude API', 'OpenAI', 'Microsoft Foundry'].map((tech, index) => (
                          <span key={`ai-platform-${index}`} style={{
                            padding: '6px 12px',
                            background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                            color: '#1e40af',
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827', display: 'block', marginBottom: '8px' }}>Vector & Search</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['ChromaDB', 'Pinecone', 'AI Search'].map((tech, index) => (
                          <span key={`ai-vector-${index}`} style={{
                            padding: '6px 12px',
                            background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                            color: '#1e40af',
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827', display: 'block', marginBottom: '8px' }}>Frameworks</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {['LangChain', 'LangGraph', 'n8n'].map((tech, index) => (
                          <span key={`ai-framework-${index}`} style={{
                            padding: '6px 12px',
                            background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                            color: '#1e40af',
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cloud Architecture */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(240, 253, 244, 0.9) 0%, rgba(220, 252, 231, 0.9) 100%)',
                borderRadius: '16px',
                padding: '32px',
                border: '1px solid rgba(187, 247, 208, 0.5)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap' }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: '20px',
                    marginBottom: '16px',
                    fontSize: '40px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
                  }}>
                    ☁️
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>Microservices & Cloud Architecture</h3>
                    <p style={{ color: '#16a34a', fontWeight: '500', fontSize: '18px', marginBottom: '12px' }}>Enterprise System Design</p>
                    <p style={{ color: '#6b7280', marginBottom: '24px', lineHeight: '1.6' }}>
                      Designing scalable, resilient distributed systems at enterprise scale
                    </p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Architecture Patterns</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {[
                        { title: 'Distributed Microservices', desc: 'Domain-driven design, service mesh architecture' },
                        { title: 'Event-Driven Architecture', desc: 'Apache Kafka, AWS MSK, message streaming' },
                        { title: 'High-Availability Design', desc: '99.9%+ uptime, fault tolerance, disaster recovery' },
                        { title: 'Observability Architecture', desc: 'Grafana stack, distributed tracing, monitoring' }
                      ].map((competency, index) => (
                        <li key={`cloud-comp-${index}`} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '12px'
                        }}>
                          <span style={{ color: '#16a34a', marginRight: '12px', fontWeight: '700', fontSize: '18px', marginTop: '2px' }}>▸</span>
                          <div>
                            <strong style={{ color: '#111827', display: 'block', marginBottom: '4px', fontSize: '14px' }}>{competency.title}</strong>
                            <span style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.4' }}>{competency.desc}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Cloud & DevOps</h4>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827', display: 'block', marginBottom: '8px' }}>Cloud Platforms</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['AWS', 'Google Cloud', 'Kubernetes', 'Docker'].map((tech, index) => (
                          <span key={`cloud-platform-${index}`} style={{
                            padding: '6px 12px',
                            background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
                            color: '#166534',
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827', display: 'block', marginBottom: '8px' }}>CI/CD & Infrastructure</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {['GitLab CI/CD', 'Terraform', 'Grafana', 'Loki'].map((tech, index) => (
                          <span key={`cloud-infra-${index}`} style={{
                            padding: '6px 12px',
                            background: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
                            color: '#166534',
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Full-Stack */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(250, 245, 255, 0.9) 0%, rgba(243, 232, 255, 0.9) 100%)',
                borderRadius: '16px',
                padding: '32px',
                border: '1px solid rgba(216, 180, 254, 0.5)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap' }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #f3e8ff 0%, #d8b4fe 100%)',
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: '20px',
                    marginBottom: '16px',
                    fontSize: '40px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
                  }}>
                    💻
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>Full-Stack Development</h3>
                    <p style={{ color: '#7c3aed', fontWeight: '500', fontSize: '18px', marginBottom: '12px' }}>Hands-on Implementation</p>
                    <p style={{ color: '#6b7280', marginBottom: '24px', lineHeight: '1.6' }}>
                      Building end-to-end applications from database to user interface
                    </p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Development Stack</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {[
                        { title: 'Backend Development', desc: 'Java/Spring Boot, Python, Node.js, REST/GraphQL APIs' },
                        { title: 'Frontend Development', desc: 'TypeScript, Angular, React, responsive design' },
                        { title: 'Database Design', desc: 'PostgreSQL, Cassandra, Redis, data modeling' },
                        { title: 'Testing & Quality', desc: 'Unit, integration, E2E testing, automation' }
                      ].map((competency, index) => (
                        <li key={`fullstack-comp-${index}`} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '12px'
                        }}>
                          <span style={{ color: '#7c3aed', marginRight: '12px', fontWeight: '700', fontSize: '18px', marginTop: '2px' }}>▸</span>
                          <div>
                            <strong style={{ color: '#111827', display: 'block', marginBottom: '4px', fontSize: '14px' }}>{competency.title}</strong>
                            <span style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.4' }}>{competency.desc}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '16px' }}>Technologies</h4>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827', display: 'block', marginBottom: '8px' }}>Backend</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['Java', 'Spring Boot', 'Python', 'Node.js'].map((tech, index) => (
                          <span key={`fullstack-backend-${index}`} style={{
                            padding: '6px 12px',
                            background: 'linear-gradient(135deg, #f3e8ff 0%, #d8b4fe 100%)',
                            color: '#7c2d12',
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '14px', fontWeight: '500', color: '#111827', display: 'block', marginBottom: '8px' }}>Frontend</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {['TypeScript', 'Angular', 'React', 'Tailwind CSS'].map((tech, index) => (
                          <span key={`fullstack-frontend-${index}`} style={{
                            padding: '6px 12px',
                            background: 'linear-gradient(135deg, #f3e8ff 0%, #d8b4fe 100%)',
                            color: '#7c2d12',
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Leadership */}
              <div style={{
                background: 'linear-gradient(135deg, rgba(255, 251, 235, 0.9) 0%, rgba(254, 243, 199, 0.9) 100%)',
                borderRadius: '16px',
                padding: '32px',
                border: '1px solid rgba(252, 211, 77, 0.5)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s'
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap' }}>
                  <div style={{
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fcd34d 100%)',
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: '20px',
                    marginBottom: '16px',
                    fontSize: '40px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
                  }}>
                    🥇
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '8px' }}>Technical Leadership & Team Management</h3>
                    <p style={{ color: '#d97706', fontWeight: '500', fontSize: '18px', marginBottom: '12px' }}>Leading high-performing engineering teams</p>
                    <p style={{ color: '#6b7280', marginBottom: '24px', lineHeight: '1.6' }}>
                      Driving technical excellence through strategic leadership and team development
                    </p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '12px' }}>Team Leadership</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {[
                        '15+ team members managed across projects',
                        'Cross-functional collaboration',
                        'Technical mentoring & coaching',
                        'Performance management'
                      ].map((item, index) => (
                        <li key={`leadership-team-${index}`} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '8px',
                          fontSize: '14px',
                          color: '#6b7280'
                        }}>
                          <span style={{ color: '#d97706', marginRight: '8px', fontWeight: 'bold' }}>•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '12px' }}>Process & Delivery</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {[
                        'Agile/SAFe methodologies',
                        'Sprint planning & execution',
                        'Risk mitigation strategies',
                        'Stakeholder management'
                      ].map((item, index) => (
                        <li key={`leadership-process-${index}`} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '8px',
                          fontSize: '14px',
                          color: '#6b7280'
                        }}>
                          <span style={{ color: '#d97706', marginRight: '8px', fontWeight: 'bold' }}>•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#111827', marginBottom: '12px' }}>Strategic Impact</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {[
                        'Technical roadmap planning',
                        'Architecture decision making',
                        'Innovation & R&D leadership',
                        'Business-tech alignment'
                      ].map((item, index) => (
                        <li key={`leadership-strategy-${index}`} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '8px',
                          fontSize: '14px',
                          color: '#6b7280'
                        }}>
                          <span style={{ color: '#d97706', marginRight: '8px', fontWeight: 'bold' }}>•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{ padding: '64px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '20px',
            padding: '32px'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontSize: '36px', fontWeight: '700', color: 'white', marginBottom: '16px' }}>Featured Projects</h2>
              <div style={{ width: '64px', height: '4px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', margin: '0 auto 24px', borderRadius: '4px' }}></div>
              <p style={{ fontSize: '20px', color: 'rgba(255, 255, 255, 0.9)', maxWidth: '768px', margin: '0 auto' }}>
                Production-grade AI systems and award-winning innovations
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
              {/* Project 1 - Civic Connect Platform */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{
                      background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)',
                      padding: '14px',
                      borderRadius: '12px',
                      marginRight: '12px',
                      fontSize: '24px',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
                    }}>
                      🏆
                    </div>
                    <div>
                      <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>Civic Connect Platform</h3>
                      <p style={{ fontSize: '14px', fontWeight: '500', color: '#7c3aed' }}>BOOST 2026 Runner-Up 🏆</p>
                    </div>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    padding: '6px 12px',
                    background: 'rgba(243, 244, 246, 0.8)',
                    borderRadius: '20px',
                    backdropFilter: 'blur(5px)',
                    WebkitBackdropFilter: 'blur(5px)'
                  }}>
                    Award Winner
                  </div>
                </div>

                <p style={{ color: '#6b7280', marginBottom: '16px', lineHeight: 1.6 }}>
                  Award-winning AI-powered conversational platform delivering 24/7 multilingual access
                  to civic services. Recognized at BOOST 2026 Ideation Camp for innovation in public
                  service delivery through advanced AI technologies.
                </p>

                <div style={{ marginBottom: '16px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Recognition & Impact</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {['BOOST 2026 Ideation Camp Runner-Up recognition', '24/7 automated civic service access', 'Multi-language support for diverse communities', 'Innovation in public service delivery model'].map((impact, index) => (
                      <li key={`impact-3-${index}`} style={{
                        fontSize: '14px',
                        color: '#6b7280',
                        marginBottom: '4px',
                        paddingLeft: '16px',
                        position: 'relative' as const
                      }}>
                        <span style={{
                          position: 'absolute' as const,
                          left: 0,
                          color: '#6b7280',
                          fontWeight: 'bold'
                        }}>→</span>
                        {impact}
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['Conversational AI', 'Public Services', 'Multi-tenant', 'NLP'].map((tech, index) => (
                    <span key={`tech-3-${index}`} style={{
                      padding: '6px 12px',
                      background: 'linear-gradient(135deg, #f3e8ff 0%, #d8b4fe 100%)',
                      color: '#7c2d12',
                      fontSize: '12px',
                      borderRadius: '8px',
                      fontWeight: '500',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                    }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project 4 - Siemens AI NOC Automation */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                transition: 'all 0.3s',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{
                      background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
                      padding: '14px',
                      borderRadius: '12px',
                      marginRight: '12px',
                      fontSize: '24px',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
                    }}>
                      ⚡
                    </div>
                    <div>
                      <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '4px' }}>Siemens AI NOC Automation</h3>
                      <p style={{ fontSize: '14px', fontWeight: '500', color: '#d97706' }}>Innovation Challenge Winner 🏆</p>
                    </div>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#9ca3af',
                    padding: '6px 12px',
                    background: 'rgba(243, 244, 246, 0.8)',
                    borderRadius: '20px',
                    backdropFilter: 'blur(5px)',
                    WebkitBackdropFilter: 'blur(5px)'
                  }}>
                    Enterprise AI
                  </div>
                </div>

                <p style={{ color: '#6b7280', marginBottom: '16px', lineHeight: 1.6 }}>
                  Innovation Challenge winning AI-powered NOC automation system. Successfully transitioned
                  from POC to functional evidence-logging system, enabling intelligent network operations
                  center automation with production-grade reliability.
                </p>

                <div style={{ marginBottom: '16px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Enterprise Success</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {['Siemens Innovation Challenge dual award winner', 'Successfully transitioned from POC to production', 'Automated network operations evidence logging', 'Intelligent incident detection and response'].map((impact, index) => (
                      <li key={`impact-4-${index}`} style={{
                        fontSize: '14px',
                        color: '#6b7280',
                        marginBottom: '4px',
                        paddingLeft: '16px',
                        position: 'relative' as const
                      }}>
                        <span style={{
                          position: 'absolute' as const,
                          left: 0,
                          color: '#6b7280',
                          fontWeight: 'bold'
                        }}>→</span>
                        {impact}
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['NOC Automation', 'Evidence Logging', 'Enterprise Integration', 'ML Monitoring'].map((tech, index) => (
                    <span key={`tech-4-${index}`} style={{
                      padding: '6px 12px',
                      background: 'linear-gradient(135deg, #fef3c7 0%, #fcd34d 100%)',
                      color: '#92400e',
                      fontSize: '12px',
                      borderRadius: '8px',
                      fontWeight: '500',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                    }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '64px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
            borderRadius: '24px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
            color: 'white',
            position: 'relative' as const,
            overflow: 'hidden',
            padding: '32px'
          }}>
            <div style={{
              position: 'absolute' as const,
              inset: 0,
              backgroundImage: `
                radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.1) 2px, transparent 2px),
                radial-gradient(circle at 80% 70%, rgba(139, 92, 246, 0.1) 2px, transparent 2px)
              `,
              backgroundSize: '80px 80px, 120px 120px'
            }}></div>

            <div style={{ maxWidth: '1024px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
              <h2 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '16px' }}>Ready to Build AI Systems That Scale?</h2>
              <p style={{ fontSize: '20px', color: '#d1d5db', marginBottom: '32px', maxWidth: '768px', margin: '0 auto 32px' }}>
                Let's discuss AI architecture opportunities, technical leadership roles, or innovative projects
                that push the boundaries of what's possible with enterprise AI.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', marginBottom: '48px' }}>
                <a
                  href="mailto:chauhan.hirenda@gmail.com"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '16px 32px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    color: '#111827',
                    fontWeight: '600',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    textDecoration: 'none',
                    transition: 'all 0.3s'
                  }}
                >
                  ✉️ Send Email
                </a>
                <a
                  href="https://www.linkedin.com/in/hirendra-c-60a6a471/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '16px 32px',
                    background: 'rgba(99, 102, 241, 0.8)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    color: 'white',
                    fontWeight: '600',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    transition: 'all 0.3s'
                  }}
                >
                  🔗 LinkedIn Profile ↗
                </a>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '24px', color: '#d1d5db' }}>
                <span>📍 Fredericton, NB, Canada</span>
                <span>📞 +1-506-230-2198</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '32px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            padding: '24px',
            textAlign: 'center' as const,
            color: '#9ca3af',
            borderRadius: '24px'
          }}>
            <p>&copy; 2026 Hirendra Chauhan. Designed with attention to detail and built for performance.</p>
          </div>
        </div>
      </footer>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }

        @media (min-width: 640px) {
          .btn-group {
            flex-direction: row !important;
          }
        }
      `}</style>
    </div>
  )
}