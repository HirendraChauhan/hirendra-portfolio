'use client'

import React, { useState, useEffect } from 'react'

export default function Portfolio() {
  const [isMobile, setIsMobile] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Enhanced theme with dark/modern aesthetic
  const themeColors = {
    primary: '#6366f1',        // Indigo-500
    primaryDark: '#4f46e5',    // Indigo-600
    secondary: '#8b5cf6',      // Violet-500
    accent: '#06b6d4',         // Cyan-500
    dark: '#0f172a',           // Slate-900
    darkCard: '#1e293b',       // Slate-800
    darkSurface: '#334155',    // Slate-600
    light: '#f8fafc',          // Slate-50
    text: '#0f172a',           // Slate-900
    textLight: '#64748b',      // Slate-500
    white: '#ffffff'
  }

  const gradientStyle = {
    background: `linear-gradient(135deg, ${themeColors.dark} 0%, ${themeColors.darkCard} 50%, ${themeColors.darkSurface} 100%)`,
    minHeight: '100vh'
  }

  const glassmorphicStyle = {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
  }

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
    transition: 'all 0.3s ease'
  }

  const navStyle = {
    position: 'fixed' as const,
    top: 0,
    width: '100%',
    background: 'rgba(15, 23, 42, 0.9)',
    backdropFilter: 'blur(15px)',
    WebkitBackdropFilter: 'blur(15px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    zIndex: 1000,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
  }

  const heroPatternStyle = {
    position: 'absolute' as const,
    inset: 0,
    backgroundImage: `
      radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.1) 2px, transparent 2px),
      radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 2px, transparent 2px),
      radial-gradient(circle at 40% 80%, rgba(6, 182, 212, 0.1) 2px, transparent 2px)
    `,
    backgroundSize: '100px 100px, 150px 150px, 120px 120px',
    animation: 'float 20s infinite linear'
  }

  // Mobile-responsive padding helper
  const responsivePadding = isMobile ? '0 16px' : '0 24px'
  const responsiveMaxWidth = isMobile ? '100%' : '1280px'

  return (
    <div style={gradientStyle}>
      <style jsx global>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }

        @keyframes glow {
          0% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.5); }
          50% { box-shadow: 0 0 40px rgba(99, 102, 241, 0.7); }
          100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.5); }
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .hover-glow:hover {
          animation: glow 2s infinite;
        }

        .mobile-hidden {
          display: ${isMobile ? 'none' : 'block'};
        }
      `}</style>

      {/* Enhanced Navigation */}
      <nav style={navStyle}>
        <div style={{ maxWidth: responsiveMaxWidth, margin: '0 auto', padding: responsivePadding }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
            <div style={{ fontWeight: '700', color: themeColors.white, fontSize: isMobile ? '16px' : '18px' }}>
              HC
            </div>

            {!isMobile ? (
              <div style={{ display: 'flex', gap: '32px' }}>
                {['Expertise', 'Experience', 'Projects', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    style={{
                      color: themeColors.light,
                      textDecoration: 'none',
                      fontWeight: '500',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      transition: 'all 0.3s',
                      border: 'transparent 1px solid'
                    }}
                    onMouseEnter={(e) => {
                      const target = e.target as HTMLElement
                      target.style.color = themeColors.primary
                      target.style.borderColor = themeColors.primary
                    }}
                    onMouseLeave={(e) => {
                      const target = e.target as HTMLElement
                      target.style.color = themeColors.light
                      target.style.borderColor = 'transparent'
                    }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            ) : (
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                style={{
                  background: 'none',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: themeColors.white,
                  padding: '8px',
                  borderRadius: '8px',
                  fontSize: '18px',
                  cursor: 'pointer'
                }}
              >
                ☰
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobile && isMenuOpen && (
          <div style={{
            background: 'rgba(15, 23, 42, 0.95)',
            backdropFilter: 'blur(15px)',
            padding: '16px 24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            {['Expertise', 'Experience', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  display: 'block',
                  color: themeColors.light,
                  textDecoration: 'none',
                  fontWeight: '500',
                  padding: '12px 0',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section style={{
        paddingTop: isMobile ? '100px' : '120px',
        paddingBottom: isMobile ? '40px' : '80px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={heroPatternStyle}></div>

        <div style={{ maxWidth: responsiveMaxWidth, margin: '0 auto', padding: responsivePadding, position: 'relative', zIndex: 10, textAlign: 'center' }}>
          {/* Name */}
          <h2 style={{
            fontSize: isMobile ? '28px' : '36px',
            fontWeight: '700',
            color: themeColors.white,
            marginBottom: '16px',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}>
            Hirendra Chauhan
          </h2>


          <p style={{
            fontSize: isMobile ? '16px' : '20px',
            color: 'rgba(255, 255, 255, 0.8)',
            maxWidth: '800px',
            margin: '0 auto 32px',
            lineHeight: '1.6'
          }}>
            Architecting AI-powered distributed systems and microservices platforms at enterprise scale.
            14+ years building resilient, event-driven architectures and intelligent automation solutions
            for energy, telecommunications, and utility sectors at companies like Siemens.
          </p>

          <div style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            gap: '16px',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '48px'
          }}>
            <a
              href="#projects"
              className="hover-glow"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: isMobile ? '14px 28px' : '16px 32px',
                background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.primaryDark} 100%)`,
                color: themeColors.white,
                fontWeight: '600',
                borderRadius: '12px',
                boxShadow: `0 4px 20px rgba(99, 102, 241, 0.4)`,
                textDecoration: 'none',
                transition: 'all 0.3s',
                minWidth: isMobile ? '200px' : '180px',
                justifyContent: 'center',
                fontSize: isMobile ? '14px' : '16px'
              }}
            >
              View My Work →
            </a>
            <a
              href="#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: isMobile ? '14px 28px' : '16px 32px',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                color: themeColors.white,
                fontWeight: '600',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                textDecoration: 'none',
                transition: 'all 0.3s',
                minWidth: isMobile ? '200px' : '180px',
                justifyContent: 'center',
                fontSize: isMobile ? '14px' : '16px'
              }}
            >
              Let's Connect ↗
            </a>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isMobile ? '8px' : '24px',
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: isMobile ? '14px' : '16px'
          }}>
            <span>📍 Fredericton, NB</span>
            {!isMobile && <div style={{ width: '4px', height: '4px', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '50%' }}></div>}
            <span>✉️ chauhan.hirendra@gmail.com</span>
            {!isMobile && <div style={{ width: '4px', height: '4px', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '50%' }}></div>}
            <span>📞 +1-506-230-2198</span>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section style={{ padding: isMobile ? '32px 0' : '64px 0' }}>
        <div style={{ maxWidth: responsiveMaxWidth, margin: '0 auto', padding: responsivePadding }}>
          <div style={{
            ...glassmorphicStyle,
            padding: isMobile ? '24px' : '32px'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: isMobile ? '16px' : '24px'
            }}>
              {[
                { icon: '📈', number: '14+', label: 'Years of Technical Leadership', color: themeColors.primary },
                { icon: '🎯', number: '99.9%', label: 'System Availability', color: themeColors.secondary },
                { icon: '🏆', number: '2', label: 'Innovation Awards Won', color: themeColors.accent },
                { icon: '💾', number: 'Millions', label: 'Events Processed Daily', color: '#f59e0b' }
              ].map((metric, index) => (
                <div key={index} style={{
                  ...cardStyle,
                  padding: isMobile ? '20px' : '24px',
                  textAlign: 'center',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  const target = e.currentTarget as HTMLElement
                  target.style.transform = 'translateY(-5px)'
                  target.style.boxShadow = `0 12px 40px rgba(0, 0, 0, 0.4)`
                }}
                onMouseLeave={(e) => {
                  const target = e.currentTarget as HTMLElement
                  target.style.transform = 'translateY(0px)'
                  target.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)'
                }}>
                  <div style={{ fontSize: isMobile ? '32px' : '40px', marginBottom: '12px' }}>{metric.icon}</div>
                  <div style={{ fontSize: isMobile ? '24px' : '32px', fontWeight: '700', color: metric.color, marginBottom: '8px' }}>{metric.number}</div>
                  <div style={{ color: themeColors.light, fontWeight: '500', fontSize: isMobile ? '13px' : '14px' }}>{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Professional Experience Section */}
      <section id="experience" style={{ padding: isMobile ? '40px 0' : '64px 0' }}>
        <div style={{ maxWidth: responsiveMaxWidth, margin: '0 auto', padding: responsivePadding }}>
          <div style={{
            ...glassmorphicStyle,
            padding: isMobile ? '24px' : '32px'
          }}>
            <div style={{ textAlign: 'center', marginBottom: isMobile ? '32px' : '48px' }}>
              <h2 style={{
                fontSize: isMobile ? '28px' : '36px',
                fontWeight: '700',
                color: themeColors.white,
                marginBottom: '16px'
              }}>
                Professional Experience
              </h2>
              <div style={{
                width: '64px',
                height: '4px',
                background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.secondary} 100%)`,
                margin: '0 auto 24px',
                borderRadius: '4px'
              }}></div>
              <p style={{
                fontSize: isMobile ? '16px' : '20px',
                color: 'rgba(255, 255, 255, 0.8)',
                maxWidth: '768px',
                margin: '0 auto'
              }}>
                14+ years of progressive leadership in enterprise software development and AI innovation
              </p>
            </div>

            <div style={{ position: 'relative' }}>
              {/* Current Role - Siemens */}
              <div style={{
                position: 'relative',
                paddingBottom: '48px',
                paddingLeft: isMobile ? '60px' : '96px'
              }}>
                <div style={{
                  position: 'absolute' as const,
                  left: 0,
                  top: 0,
                  width: isMobile ? '40px' : '64px',
                  height: isMobile ? '40px' : '64px',
                  background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.secondary} 100%)`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isMobile ? '20px' : '24px',
                  color: themeColors.white,
                  boxShadow: `0 8px 25px rgba(99, 102, 241, 0.4)`,
                  zIndex: 10
                }}>
                  🧠
                </div>
                <div style={{
                  position: 'absolute' as const,
                  left: isMobile ? '20px' : '32px',
                  top: isMobile ? '40px' : '64px',
                  bottom: '-32px',
                  width: '2px',
                  background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.secondary} 100%)`
                }}></div>

                <div style={{
                  ...cardStyle,
                  padding: isMobile ? '20px' : '32px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '16px',
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: isMobile ? '8px' : '0'
                  }}>
                    <div>
                      <h3 style={{
                        fontSize: isMobile ? '18px' : '20px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '8px'
                      }}>
                        Lead Software Developer
                      </h3>
                      <p style={{
                        color: themeColors.primary,
                        fontWeight: '500',
                        fontSize: isMobile ? '14px' : '16px'
                      }}>
                        Siemens | Fredericton, NB
                      </p>
                    </div>
                    <div style={{
                      fontSize: isMobile ? '12px' : '14px',
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontWeight: '500'
                    }}>
                      Oct 2021 – Present
                    </div>
                  </div>

                  <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontStyle: 'italic',
                    marginBottom: '24px',
                    fontSize: isMobile ? '14px' : '15px'
                  }}>
                    <strong>Key Projects:</strong> Charging as a Service (CaaS) - Cloud-native subscription-based EV charging platform;
                    Distributed Energy Management System (DEMS) - Enterprise utility platform for managing distributed energy resources
                  </p>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '24px',
                    marginBottom: '24px'
                  }}>
                    <div>
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '12px'
                      }}>
                        AI & Enterprise Architecture
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                        <li style={{ marginBottom: '8px' }}>• Built MCP server from scratch for LLM-enterprise integration</li>
                        <li style={{ marginBottom: '8px' }}>• Implemented ReAct agents with structured reasoning workflows</li>
                        <li style={{ marginBottom: '8px' }}>• Designed hybrid AI + cloud-native architectures</li>
                        <li style={{ marginBottom: '8px' }}>• Led production-grade RAG pipeline implementations</li>
                      </ul>
                    </div>
                    <div>
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '12px'
                      }}>
                        Technical Leadership & Impact
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                        <li style={{ marginBottom: '8px' }}>• Maintained 99.9% system availability across distributed services</li>
                        <li style={{ marginBottom: '8px' }}>• Led end-to-end SDLC for cloud-native SaaS platforms</li>
                        <li style={{ marginBottom: '8px' }}>• Accelerated development velocity by 40% using AI-assisted workflows</li>
                        <li style={{ marginBottom: '8px' }}>• Designed observability systems for AI agent monitoring</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '600',
                      color: themeColors.white,
                      marginBottom: '12px'
                    }}>
                      CaaS & DEMS Platform Details
                    </h4>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))',
                      gap: '16px'
                    }}>
                      <div style={{
                        background: 'rgba(99, 102, 241, 0.2)',
                        padding: '16px',
                        borderRadius: '8px',
                        border: `1px solid ${themeColors.primary}`
                      }}>
                        <strong style={{ color: themeColors.primary }}>🔋 Charging as a Service (CaaS)</strong>
                        <p style={{ fontSize: '14px', marginTop: '8px', color: 'rgba(255, 255, 255, 0.8)' }}>
                          Turnkey EV charging solutions with real-time monitoring, session management,
                          and event-driven microservices for scalable infrastructure operations
                        </p>
                      </div>
                      <div style={{
                        background: 'rgba(139, 92, 246, 0.2)',
                        padding: '16px',
                        borderRadius: '8px',
                        border: `1px solid ${themeColors.secondary}`
                      }}>
                        <strong style={{ color: themeColors.secondary }}>⚡ Distributed Energy Management (DEMS)</strong>
                        <p style={{ fontSize: '14px', marginTop: '8px', color: 'rgba(255, 255, 255, 0.8)' }}>
                          Smart grid platform managing solar, storage, and smart meters with real-time data ingestion,
                          grid optimization, and energy analytics through scalable event-driven architecture
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Module Lead - Siemens India */}
              <div style={{
                position: 'relative',
                paddingBottom: '48px',
                paddingLeft: isMobile ? '60px' : '96px'
              }}>
                <div style={{
                  position: 'absolute' as const,
                  left: 0,
                  top: 0,
                  width: isMobile ? '40px' : '64px',
                  height: isMobile ? '40px' : '64px',
                  background: `linear-gradient(135deg, ${themeColors.accent} 0%, ${themeColors.secondary} 100%)`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isMobile ? '20px' : '24px',
                  color: themeColors.white,
                  boxShadow: `0 8px 25px rgba(6, 182, 212, 0.4)`,
                  zIndex: 10
                }}>
                  💾
                </div>
                <div style={{
                  position: 'absolute' as const,
                  left: isMobile ? '20px' : '32px',
                  top: isMobile ? '40px' : '64px',
                  bottom: '-32px',
                  width: '2px',
                  background: `linear-gradient(135deg, ${themeColors.accent} 0%, ${themeColors.secondary} 100%)`
                }}></div>

                <div style={{
                  ...cardStyle,
                  padding: isMobile ? '20px' : '32px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '16px',
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: isMobile ? '8px' : '0'
                  }}>
                    <div>
                      <h3 style={{
                        fontSize: isMobile ? '18px' : '20px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '8px'
                      }}>
                        Module Lead
                      </h3>
                      <p style={{
                        color: themeColors.accent,
                        fontWeight: '500',
                        fontSize: isMobile ? '14px' : '16px'
                      }}>
                        Siemens | Noida, India
                      </p>
                    </div>
                    <div style={{
                      fontSize: isMobile ? '12px' : '14px',
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontWeight: '500'
                    }}>
                      Dec 2016 – Oct 2021
                    </div>
                  </div>

                  <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontStyle: 'italic',
                    marginBottom: '24px',
                    fontSize: isMobile ? '14px' : '15px'
                  }}>
                    <strong>Key Project:</strong> Siemens EnergyIP - Advanced utility platform (MDMS) enabling smart grid capabilities
                    through large-scale meter data processing and distributed energy resource management
                  </p>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '24px'
                  }}>
                    <div>
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '12px'
                      }}>
                        Enterprise Scale Engineering
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                        <li style={{ marginBottom: '8px' }}>• Processed millions of smart meter events in near real-time</li>
                        <li style={{ marginBottom: '8px' }}>• Built event-driven workflows with Apache Cassandra</li>
                        <li style={{ marginBottom: '8px' }}>• Integrated SOAP/REST services for enterprise systems</li>
                        <li style={{ marginBottom: '8px' }}>• Led module delivery from analysis to QE handoff</li>
                      </ul>
                    </div>
                    <div>
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '12px'
                      }}>
                        Architecture & Team Impact
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                        <li style={{ marginBottom: '8px' }}>• Designed scalable backend services for distributed systems</li>
                        <li style={{ marginBottom: '8px' }}>• Collaborated with architects on fault-tolerant designs</li>
                        <li style={{ marginBottom: '8px' }}>• Managed team of 8-12 engineers across utility domain</li>
                        <li style={{ marginBottom: '8px' }}>• Delivered production fixes for complex customer issues</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Senior Software Engineer - Ciena */}
              <div style={{
                position: 'relative',
                paddingBottom: '48px',
                paddingLeft: isMobile ? '60px' : '96px'
              }}>
                <div style={{
                  position: 'absolute' as const,
                  left: 0,
                  top: 0,
                  width: isMobile ? '40px' : '64px',
                  height: isMobile ? '40px' : '64px',
                  background: `linear-gradient(135deg, ${themeColors.secondary} 0%, #ec4899 100%)`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isMobile ? '20px' : '24px',
                  color: themeColors.white,
                  boxShadow: `0 8px 25px rgba(139, 92, 246, 0.4)`,
                  zIndex: 10
                }}>
                  📡
                </div>
                <div style={{
                  position: 'absolute' as const,
                  left: isMobile ? '20px' : '32px',
                  top: isMobile ? '40px' : '64px',
                  bottom: '-32px',
                  width: '2px',
                  background: `linear-gradient(135deg, ${themeColors.secondary} 0%, #ec4899 100%)`
                }}></div>

                <div style={{
                  ...cardStyle,
                  padding: isMobile ? '20px' : '32px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '16px',
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: isMobile ? '8px' : '0'
                  }}>
                    <div>
                      <h3 style={{
                        fontSize: isMobile ? '18px' : '20px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '8px'
                      }}>
                        Senior Software Engineer
                      </h3>
                      <p style={{
                        color: themeColors.secondary,
                        fontWeight: '500',
                        fontSize: isMobile ? '14px' : '16px'
                      }}>
                        Ciena | Gurgaon, India
                      </p>
                    </div>
                    <div style={{
                      fontSize: isMobile ? '12px' : '14px',
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontWeight: '500'
                    }}>
                      Dec 2013 – Dec 2016
                    </div>
                  </div>

                  <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontStyle: 'italic',
                    marginBottom: '24px',
                    fontSize: isMobile ? '14px' : '15px'
                  }}>
                    <strong>Focus:</strong> Telecommunications network monitoring and management systems for enterprise clients.
                    Built high-performance applications for network element monitoring and performance analytics.
                  </p>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '24px'
                  }}>
                    <div>
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '12px'
                      }}>
                        Technical Achievements
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                        <li style={{ marginBottom: '8px' }}>• Designed and developed network element monitoring systems</li>
                        <li style={{ marginBottom: '8px' }}>• Built real-time performance analytics dashboards</li>
                        <li style={{ marginBottom: '8px' }}>• Implemented SNMP-based network management protocols</li>
                        <li style={{ marginBottom: '8px' }}>• Developed Java-based enterprise desktop applications</li>
                      </ul>
                    </div>
                    <div>
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '12px'
                      }}>
                        Leadership & Impact
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                        <li style={{ marginBottom: '8px' }}>• Led technical discussions with international clients</li>
                        <li style={{ marginBottom: '8px' }}>• Mentored junior developers on telecom domain knowledge</li>
                        <li style={{ marginBottom: '8px' }}>• Drove requirements analysis and technical specifications</li>
                        <li style={{ marginBottom: '8px' }}>• Delivered critical systems for major telecom operators</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Software Engineer - Sopra */}
              <div style={{
                position: 'relative',
                paddingLeft: isMobile ? '60px' : '96px'
              }}>
                <div style={{
                  position: 'absolute' as const,
                  left: 0,
                  top: 0,
                  width: isMobile ? '40px' : '64px',
                  height: isMobile ? '40px' : '64px',
                  background: `linear-gradient(135deg, #f59e0b 0%, #d97706 100%)`,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isMobile ? '20px' : '24px',
                  color: themeColors.white,
                  boxShadow: `0 8px 25px rgba(245, 158, 11, 0.4)`,
                  zIndex: 10
                }}>
                  ✈️
                </div>

                <div style={{
                  ...cardStyle,
                  padding: isMobile ? '20px' : '32px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '16px',
                    flexDirection: isMobile ? 'column' : 'row',
                    gap: isMobile ? '8px' : '0'
                  }}>
                    <div>
                      <h3 style={{
                        fontSize: isMobile ? '18px' : '20px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '8px'
                      }}>
                        Software Engineer
                      </h3>
                      <p style={{
                        color: '#f59e0b',
                        fontWeight: '500',
                        fontSize: isMobile ? '14px' : '16px'
                      }}>
                        Sopra (Airbus Project) | Noida, India
                      </p>
                    </div>
                    <div style={{
                      fontSize: isMobile ? '12px' : '14px',
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontWeight: '500'
                    }}>
                      July 2011 – Dec 2013
                    </div>
                  </div>

                  <p style={{
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontStyle: 'italic',
                    marginBottom: '24px',
                    fontSize: isMobile ? '14px' : '15px'
                  }}>
                    <strong>Focus:</strong> Aircraft technical documentation systems for Airbus.
                    Developed SGML/XML processing applications for aviation technical manuals and documentation generation.
                  </p>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '24px'
                  }}>
                    <div>
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '12px'
                      }}>
                        Technical Contributions
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                        <li style={{ marginBottom: '8px' }}>• Built SGML/XML processing engines for aircraft documentation</li>
                        <li style={{ marginBottom: '8px' }}>• Developed automated technical manual generation systems</li>
                        <li style={{ marginBottom: '8px' }}>• Created Java Swing applications for document authoring</li>
                        <li style={{ marginBottom: '8px' }}>• Implemented complex data transformation workflows</li>
                      </ul>
                    </div>
                    <div>
                      <h4 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '12px'
                      }}>
                        Professional Growth
                      </h4>
                      <ul style={{ listStyle: 'none', padding: 0, fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)' }}>
                        <li style={{ marginBottom: '8px' }}>• Gained deep understanding of aviation industry standards</li>
                        <li style={{ marginBottom: '8px' }}>• Collaborated with international Airbus teams</li>
                        <li style={{ marginBottom: '8px' }}>• Learned complex document processing architectures</li>
                        <li style={{ marginBottom: '8px' }}>• Built foundation for enterprise software development</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Expertise Section */}
      <section id="expertise" style={{ padding: isMobile ? '40px 0' : '64px 0' }}>
        <div style={{ maxWidth: responsiveMaxWidth, margin: '0 auto', padding: responsivePadding }}>
          <div style={{
            ...glassmorphicStyle,
            padding: isMobile ? '24px' : '32px'
          }}>
            <div style={{ textAlign: 'center', marginBottom: isMobile ? '32px' : '48px' }}>
              <h2 style={{
                fontSize: isMobile ? '28px' : '36px',
                fontWeight: '700',
                color: themeColors.white,
                marginBottom: '16px'
              }}>
                Technical Expertise
              </h2>
              <div style={{
                width: '64px',
                height: '4px',
                background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.secondary} 100%)`,
                margin: '0 auto 24px',
                borderRadius: '4px'
              }}></div>
              <p style={{
                fontSize: isMobile ? '16px' : '20px',
                color: 'rgba(255, 255, 255, 0.8)',
                maxWidth: '768px',
                margin: '0 auto'
              }}>
                Comprehensive expertise spanning AI architecture, distributed systems, and enterprise software engineering
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(400px, 1fr))',
              gap: '24px'
            }}>
              {/* AI Architecture & Design */}
              <div style={{
                ...cardStyle,
                padding: isMobile ? '20px' : '32px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: '24px',
                  flexDirection: isMobile ? 'column' : 'row',
                  textAlign: isMobile ? 'center' : 'left'
                }}>
                  <div style={{
                    background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.primaryDark} 100%)`,
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: isMobile ? 0 : '20px',
                    marginBottom: isMobile ? '16px' : 0,
                    fontSize: '40px',
                    boxShadow: `0 4px 20px rgba(99, 102, 241, 0.4)`
                  }}>
                    🧠
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{
                      fontSize: isMobile ? '20px' : '24px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '8px'
                    }}>
                      AI Architecture & Design
                    </h3>
                    <p style={{
                      color: themeColors.primary,
                      fontWeight: '500',
                      fontSize: isMobile ? '16px' : '18px',
                      marginBottom: '12px'
                    }}>
                      Strategic AI System Design
                    </p>
                    <p style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: '24px',
                      lineHeight: '1.6'
                    }}>
                      Leading enterprise AI transformation from concept to production
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '24px'
                }}>
                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Core AI Competencies
                    </h4>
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
                          <span style={{
                            color: themeColors.primary,
                            marginRight: '12px',
                            fontWeight: '700',
                            fontSize: '18px',
                            marginTop: '2px'
                          }}>▸</span>
                          <div>
                            <strong style={{
                              color: themeColors.white,
                              display: 'block',
                              marginBottom: '4px',
                              fontSize: '14px'
                            }}>
                              {competency.title}
                            </strong>
                            <span style={{
                              fontSize: '13px',
                              color: 'rgba(255, 255, 255, 0.7)',
                              lineHeight: '1.4'
                            }}>
                              {competency.desc}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      AI Technologies
                    </h4>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        AI Platforms
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['AWS Bedrock', 'Claude API', 'OpenAI', 'Microsoft Foundry'].map((tech, index) => (
                          <span key={`ai-platform-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.primaryDark} 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Frameworks
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {['LangChain', 'LangGraph', 'n8n', 'ChromaDB', 'Pinecone'].map((tech, index) => (
                          <span key={`ai-framework-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.primaryDark} 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Microservices & Cloud Architecture */}
              <div style={{
                ...cardStyle,
                padding: isMobile ? '20px' : '32px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: '24px',
                  flexDirection: isMobile ? 'column' : 'row',
                  textAlign: isMobile ? 'center' : 'left'
                }}>
                  <div style={{
                    background: `linear-gradient(135deg, ${themeColors.accent} 0%, ${themeColors.secondary} 100%)`,
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: isMobile ? 0 : '20px',
                    marginBottom: isMobile ? '16px' : 0,
                    fontSize: '40px',
                    boxShadow: `0 4px 20px rgba(6, 182, 212, 0.4)`
                  }}>
                    ☁️
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{
                      fontSize: isMobile ? '20px' : '24px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '8px'
                    }}>
                      Microservices & Cloud Architecture
                    </h3>
                    <p style={{
                      color: themeColors.accent,
                      fontWeight: '500',
                      fontSize: isMobile ? '16px' : '18px',
                      marginBottom: '12px'
                    }}>
                      Enterprise System Design
                    </p>
                    <p style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: '24px',
                      lineHeight: '1.6'
                    }}>
                      Designing scalable, resilient distributed systems at enterprise scale
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '24px'
                }}>
                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Architecture Patterns
                    </h4>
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
                          <span style={{
                            color: themeColors.accent,
                            marginRight: '12px',
                            fontWeight: '700',
                            fontSize: '18px',
                            marginTop: '2px'
                          }}>▸</span>
                          <div>
                            <strong style={{
                              color: themeColors.white,
                              display: 'block',
                              marginBottom: '4px',
                              fontSize: '14px'
                            }}>
                              {competency.title}
                            </strong>
                            <span style={{
                              fontSize: '13px',
                              color: 'rgba(255, 255, 255, 0.7)',
                              lineHeight: '1.4'
                            }}>
                              {competency.desc}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Cloud & DevOps
                    </h4>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Cloud Platforms
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['AWS', 'Google Cloud', 'Kubernetes', 'Docker'].map((tech, index) => (
                          <span key={`cloud-platform-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, ${themeColors.accent} 0%, ${themeColors.secondary} 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(6, 182, 212, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        CI/CD & Infrastructure
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {['GitLab CI/CD', 'Terraform', 'Grafana', 'Loki'].map((tech, index) => (
                          <span key={`cloud-infra-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, ${themeColors.accent} 0%, ${themeColors.secondary} 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(6, 182, 212, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Full-Stack Development */}
              <div style={{
                ...cardStyle,
                padding: isMobile ? '20px' : '32px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: '24px',
                  flexDirection: isMobile ? 'column' : 'row',
                  textAlign: isMobile ? 'center' : 'left'
                }}>
                  <div style={{
                    background: `linear-gradient(135deg, ${themeColors.secondary} 0%, #ec4899 100%)`,
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: isMobile ? 0 : '20px',
                    marginBottom: isMobile ? '16px' : 0,
                    fontSize: '40px',
                    boxShadow: `0 4px 20px rgba(139, 92, 246, 0.4)`
                  }}>
                    💻
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{
                      fontSize: isMobile ? '20px' : '24px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '8px'
                    }}>
                      Full-Stack Development
                    </h3>
                    <p style={{
                      color: themeColors.secondary,
                      fontWeight: '500',
                      fontSize: isMobile ? '16px' : '18px',
                      marginBottom: '12px'
                    }}>
                      Hands-on Implementation
                    </p>
                    <p style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: '24px',
                      lineHeight: '1.6'
                    }}>
                      Building end-to-end applications from database to user interface
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '24px'
                }}>
                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Development Stack
                    </h4>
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
                          <span style={{
                            color: themeColors.secondary,
                            marginRight: '12px',
                            fontWeight: '700',
                            fontSize: '18px',
                            marginTop: '2px'
                          }}>▸</span>
                          <div>
                            <strong style={{
                              color: themeColors.white,
                              display: 'block',
                              marginBottom: '4px',
                              fontSize: '14px'
                            }}>
                              {competency.title}
                            </strong>
                            <span style={{
                              fontSize: '13px',
                              color: 'rgba(255, 255, 255, 0.7)',
                              lineHeight: '1.4'
                            }}>
                              {competency.desc}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Technologies
                    </h4>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Backend
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['Java', 'Spring Boot', 'Python', 'Node.js'].map((tech, index) => (
                          <span key={`fullstack-backend-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, ${themeColors.secondary} 0%, #ec4899 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(139, 92, 246, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Frontend
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {['TypeScript', 'Angular', 'React', 'Tailwind CSS'].map((tech, index) => (
                          <span key={`fullstack-frontend-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, ${themeColors.secondary} 0%, #ec4899 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(139, 92, 246, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Leadership */}
              <div style={{
                ...cardStyle,
                padding: isMobile ? '20px' : '32px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: '24px',
                  flexDirection: isMobile ? 'column' : 'row',
                  textAlign: isMobile ? 'center' : 'left'
                }}>
                  <div style={{
                    background: `linear-gradient(135deg, #f59e0b 0%, #d97706 100%)`,
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: isMobile ? 0 : '20px',
                    marginBottom: isMobile ? '16px' : 0,
                    fontSize: '40px',
                    boxShadow: `0 4px 20px rgba(245, 158, 11, 0.4)`
                  }}>
                    🥇
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{
                      fontSize: isMobile ? '20px' : '24px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '8px'
                    }}>
                      Technical Leadership
                    </h3>
                    <p style={{
                      color: '#f59e0b',
                      fontWeight: '500',
                      fontSize: isMobile ? '16px' : '18px',
                      marginBottom: '12px'
                    }}>
                      Team Management & Strategy
                    </p>
                    <p style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: '24px',
                      lineHeight: '1.6'
                    }}>
                      Leading high-performing engineering teams and driving technical excellence
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '24px'
                }}>
                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '12px'
                    }}>
                      Team Leadership
                    </h4>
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
                          color: 'rgba(255, 255, 255, 0.8)'
                        }}>
                          <span style={{ color: '#f59e0b', marginRight: '8px', fontWeight: 'bold' }}>•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '12px'
                    }}>
                      Strategic Impact
                    </h4>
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
                          color: 'rgba(255, 255, 255, 0.8)'
                        }}>
                          <span style={{ color: '#f59e0b', marginRight: '8px', fontWeight: 'bold' }}>•</span>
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

      {/* Domain Expertise Section */}
      <section style={{ padding: isMobile ? '40px 0' : '64px 0' }}>
        <div style={{ maxWidth: responsiveMaxWidth, margin: '0 auto', padding: responsivePadding }}>
          <div style={{
            ...glassmorphicStyle,
            padding: isMobile ? '24px' : '32px'
          }}>
            <div style={{ textAlign: 'center', marginBottom: isMobile ? '32px' : '48px' }}>
              <h2 style={{
                fontSize: isMobile ? '28px' : '36px',
                fontWeight: '700',
                color: themeColors.white,
                marginBottom: '16px'
              }}>
                Domain Expertise
              </h2>
              <div style={{
                width: '64px',
                height: '4px',
                background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.secondary} 100%)`,
                margin: '0 auto 24px',
                borderRadius: '4px'
              }}></div>
              <p style={{
                fontSize: isMobile ? '16px' : '20px',
                color: 'rgba(255, 255, 255, 0.8)',
                maxWidth: '768px',
                margin: '0 auto'
              }}>
                Deep energy sector expertise from 10+ years at Siemens, spanning smart grid, EV charging, and utility-scale platforms
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(400px, 1fr))',
              gap: '24px'
            }}>
              {/* Smart Grid & Utility Systems */}
              <div style={{
                ...cardStyle,
                padding: isMobile ? '20px' : '32px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: '24px',
                  flexDirection: isMobile ? 'column' : 'row',
                  textAlign: isMobile ? 'center' : 'left'
                }}>
                  <div style={{
                    background: `linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)`,
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: isMobile ? 0 : '20px',
                    marginBottom: isMobile ? '16px' : 0,
                    fontSize: '40px',
                    boxShadow: `0 4px 20px rgba(14, 165, 233, 0.4)`
                  }}>
                    ⚡
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{
                      fontSize: isMobile ? '20px' : '24px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '8px'
                    }}>
                      Smart Grid & Utility Systems
                    </h3>
                    <p style={{
                      color: '#0ea5e9',
                      fontWeight: '500',
                      fontSize: isMobile ? '16px' : '18px',
                      marginBottom: '12px'
                    }}>
                      Enterprise Utility Platform Development
                    </p>
                    <p style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: '24px',
                      lineHeight: '1.6'
                    }}>
                      Building mission-critical utility platforms processing millions of meter events daily
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '24px'
                }}>
                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Core Systems
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {[
                        { title: 'Siemens EnergyIP MDMS', desc: 'Meter Data Management System for utilities' },
                        { title: 'Smart Meter Integration', desc: 'Real-time AMI data processing at scale' },
                        { title: 'Grid Analytics Platform', desc: 'Advanced analytics for grid optimization' },
                        { title: 'Utility Customer Systems', desc: 'Billing and customer information systems' }
                      ].map((system, index) => (
                        <li key={`grid-system-${index}`} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '12px'
                        }}>
                          <span style={{
                            color: '#0ea5e9',
                            marginRight: '12px',
                            fontWeight: '700',
                            fontSize: '18px',
                            marginTop: '2px'
                          }}>▸</span>
                          <div>
                            <strong style={{
                              color: themeColors.white,
                              display: 'block',
                              marginBottom: '4px',
                              fontSize: '14px'
                            }}>
                              {system.title}
                            </strong>
                            <span style={{
                              fontSize: '13px',
                              color: 'rgba(255, 255, 255, 0.7)',
                              lineHeight: '1.4'
                            }}>
                              {system.desc}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Technical Expertise
                    </h4>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Data Processing
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['Apache Cassandra', 'Real-time Streaming', 'Time Series Data', 'Event Processing'].map((tech, index) => (
                          <span key={`grid-data-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(14, 165, 233, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Integration
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {['SOAP/REST APIs', 'Enterprise Integration', 'Utility Protocols', 'Data Validation'].map((tech, index) => (
                          <span key={`grid-integration-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(14, 165, 233, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* EV Charging & Energy Management */}
              <div style={{
                ...cardStyle,
                padding: isMobile ? '20px' : '32px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: '24px',
                  flexDirection: isMobile ? 'column' : 'row',
                  textAlign: isMobile ? 'center' : 'left'
                }}>
                  <div style={{
                    background: `linear-gradient(135deg, #10b981 0%, #059669 100%)`,
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: isMobile ? 0 : '20px',
                    marginBottom: isMobile ? '16px' : 0,
                    fontSize: '40px',
                    boxShadow: `0 4px 20px rgba(16, 185, 129, 0.4)`
                  }}>
                    🔋
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{
                      fontSize: isMobile ? '20px' : '24px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '8px'
                    }}>
                      EV Charging & Energy Management
                    </h3>
                    <p style={{
                      color: '#10b981',
                      fontWeight: '500',
                      fontSize: isMobile ? '16px' : '18px',
                      marginBottom: '12px'
                    }}>
                      Next-Generation Energy Infrastructure
                    </p>
                    <p style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: '24px',
                      lineHeight: '1.6'
                    }}>
                      Leading development of cloud-native platforms for EV charging and distributed energy resources
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '24px'
                }}>
                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Platform Development
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {[
                        { title: 'Charging as a Service (CaaS)', desc: 'Subscription-based EV charging platform' },
                        { title: 'DEMS Platform', desc: 'Distributed Energy Management System' },
                        { title: 'Session Management', desc: 'Real-time charging session orchestration' },
                        { title: 'Energy Analytics', desc: 'Grid optimization and demand response' }
                      ].map((platform, index) => (
                        <li key={`ev-platform-${index}`} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '12px'
                        }}>
                          <span style={{
                            color: '#10b981',
                            marginRight: '12px',
                            fontWeight: '700',
                            fontSize: '18px',
                            marginTop: '2px'
                          }}>▸</span>
                          <div>
                            <strong style={{
                              color: themeColors.white,
                              display: 'block',
                              marginBottom: '4px',
                              fontSize: '14px'
                            }}>
                              {platform.title}
                            </strong>
                            <span style={{
                              fontSize: '13px',
                              color: 'rgba(255, 255, 255, 0.7)',
                              lineHeight: '1.4'
                            }}>
                              {platform.desc}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Energy Technologies
                    </h4>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Infrastructure
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['EV Charging Networks', 'Solar Integration', 'Battery Storage', 'Smart Meters'].map((tech, index) => (
                          <span key={`ev-infra-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, #10b981 0%, #059669 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Operations
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {['Real-time Monitoring', 'Load Balancing', 'Demand Response', 'Grid Optimization'].map((tech, index) => (
                          <span key={`ev-ops-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, #10b981 0%, #059669 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Telecommunications & Aerospace */}
              <div style={{
                ...cardStyle,
                padding: isMobile ? '20px' : '32px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: '24px',
                  flexDirection: isMobile ? 'column' : 'row',
                  textAlign: isMobile ? 'center' : 'left'
                }}>
                  <div style={{
                    background: `linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)`,
                    padding: '20px',
                    borderRadius: '16px',
                    marginRight: isMobile ? 0 : '20px',
                    marginBottom: isMobile ? '16px' : 0,
                    fontSize: '40px',
                    boxShadow: `0 4px 20px rgba(139, 92, 246, 0.4)`
                  }}>
                    📡
                  </div>
                  <div style={{ flex: 1, minWidth: '300px' }}>
                    <h3 style={{
                      fontSize: isMobile ? '20px' : '24px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '8px'
                    }}>
                      Telecommunications & Aerospace
                    </h3>
                    <p style={{
                      color: '#8b5cf6',
                      fontWeight: '500',
                      fontSize: isMobile ? '16px' : '18px',
                      marginBottom: '12px'
                    }}>
                      Network Monitoring & Aviation Systems
                    </p>
                    <p style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      marginBottom: '24px',
                      lineHeight: '1.6'
                    }}>
                      Enterprise application development for telecommunications (Ciena) and aerospace (Airbus/Sopra)
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '24px'
                }}>
                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Technical Contributions
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                      {[
                        { title: 'Network Element Monitoring', desc: 'Real-time telecommunications network monitoring systems' },
                        { title: 'Aircraft Documentation Generation', desc: 'SGML/XML processing for aviation technical documentation' },
                        { title: 'Enterprise Application Development', desc: 'Java Swing desktop applications for mission-critical systems' },
                        { title: 'System Integration', desc: 'Complex enterprise system integration and data processing' }
                      ].map((contribution, index) => (
                        <li key={`telecom-contribution-${index}`} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          marginBottom: '12px'
                        }}>
                          <span style={{
                            color: '#8b5cf6',
                            marginRight: '12px',
                            fontWeight: '700',
                            fontSize: '18px',
                            marginTop: '2px'
                          }}>▸</span>
                          <div>
                            <strong style={{
                              color: themeColors.white,
                              display: 'block',
                              marginBottom: '4px',
                              fontSize: '14px'
                            }}>
                              {contribution.title}
                            </strong>
                            <span style={{
                              fontSize: '13px',
                              color: 'rgba(255, 255, 255, 0.7)',
                              lineHeight: '1.4'
                            }}>
                              {contribution.desc}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: themeColors.white,
                      marginBottom: '16px'
                    }}>
                      Domain Technologies
                    </h4>
                    <div style={{ marginBottom: '16px' }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Telecommunications
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                        {['Network Monitoring', 'SNMP', 'Telecom Protocols', 'Performance Analytics'].map((tech, index) => (
                          <span key={`telecom-tech-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(139, 92, 246, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '500',
                        color: themeColors.white,
                        display: 'block',
                        marginBottom: '8px'
                      }}>
                        Aerospace
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {['SGML/XML Processing', 'Technical Documentation', 'Aviation Standards', 'Document Generation'].map((tech, index) => (
                          <span key={`aerospace-tech-${index}`} style={{
                            padding: '6px 12px',
                            background: `linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)`,
                            color: themeColors.white,
                            fontSize: '12px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            boxShadow: '0 2px 8px rgba(139, 92, 246, 0.3)'
                          }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Domain Impact Metrics */}
            <div style={{ marginTop: '48px', textAlign: 'center' }}>
              <h3 style={{
                fontSize: isMobile ? '20px' : '24px',
                fontWeight: '700',
                color: themeColors.white,
                marginBottom: '32px'
              }}>
                Domain Impact Metrics
              </h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '24px'
              }}>
                {[
                  { icon: '⚡', number: 'Millions', label: 'Meter Events Processed Daily', color: '#0ea5e9' },
                  { icon: '🏭', number: '50+', label: 'Utility Customers Served', color: '#10b981' },
                  { icon: '🔋', number: '99.9%', label: 'Energy Platform Uptime', color: themeColors.primary },
                  { icon: '🌍', number: '10+', label: 'Years in Energy Sector', color: '#f59e0b' }
                ].map((metric, index) => (
                  <div key={`domain-metric-${index}`} style={{
                    ...cardStyle,
                    padding: isMobile ? '20px' : '24px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: isMobile ? '28px' : '32px', marginBottom: '12px' }}>{metric.icon}</div>
                    <div style={{
                      fontSize: isMobile ? '20px' : '24px',
                      fontWeight: '700',
                      color: metric.color,
                      marginBottom: '8px'
                    }}>
                      {metric.number}
                    </div>
                    <div style={{
                      fontSize: isMobile ? '12px' : '14px',
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontWeight: '500'
                    }}>
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{ padding: isMobile ? '40px 0' : '64px 0' }}>
        <div style={{ maxWidth: responsiveMaxWidth, margin: '0 auto', padding: responsivePadding }}>
          <div style={{
            ...glassmorphicStyle,
            padding: isMobile ? '24px' : '32px'
          }}>
            <div style={{ textAlign: 'center', marginBottom: isMobile ? '32px' : '48px' }}>
              <h2 style={{
                fontSize: isMobile ? '28px' : '36px',
                fontWeight: '700',
                color: themeColors.white,
                marginBottom: '16px'
              }}>
                Featured Projects
              </h2>
              <div style={{
                width: '64px',
                height: '4px',
                background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.secondary} 100%)`,
                margin: '0 auto 24px',
                borderRadius: '4px'
              }}></div>
              <p style={{
                fontSize: isMobile ? '16px' : '20px',
                color: 'rgba(255, 255, 255, 0.8)',
                maxWidth: '768px',
                margin: '0 auto'
              }}>
                Award-winning AI systems and enterprise platforms
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '24px'
            }}>
              {/* Project 1 - Civic Connect */}
              <div style={{
                ...cardStyle,
                padding: isMobile ? '20px' : '24px'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '16px',
                  flexDirection: isMobile ? 'column' : 'row',
                  gap: isMobile ? '12px' : '0'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{
                      background: `linear-gradient(135deg, ${themeColors.secondary} 0%, ${themeColors.primary} 100%)`,
                      padding: '12px',
                      borderRadius: '12px',
                      marginRight: '12px',
                      fontSize: '20px'
                    }}>🏆</div>
                    <div>
                      <h3 style={{
                        fontSize: isMobile ? '16px' : '18px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '4px'
                      }}>
                        Civic Connect Platform
                      </h3>
                      <p style={{ fontSize: '14px', fontWeight: '500', color: themeColors.secondary }}>
                        BOOST 2026 Runner-Up 🏆
                      </p>
                    </div>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.6)',
                    padding: '6px 12px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '20px'
                  }}>
                    Award Winner
                  </div>
                </div>

                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  marginBottom: '16px',
                  lineHeight: '1.5',
                  fontSize: isMobile ? '14px' : '15px'
                }}>
                  Award-winning AI-powered conversational platform delivering 24/7 multilingual access
                  to civic services. Recognized at BOOST 2026 Ideation Camp for innovation in public service delivery.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['Conversational AI', 'Multi-tenant', 'NLP', 'Public Services'].map((tech, index) => (
                    <span key={tech} style={{
                      padding: '4px 8px',
                      background: `linear-gradient(135deg, ${themeColors.secondary} 0%, ${themeColors.primary} 100%)`,
                      color: themeColors.white,
                      fontSize: '11px',
                      borderRadius: '6px',
                      fontWeight: '500'
                    }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project 2 - Siemens AI NOC */}
              <div style={{
                ...cardStyle,
                padding: isMobile ? '20px' : '24px'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '16px',
                  flexDirection: isMobile ? 'column' : 'row',
                  gap: isMobile ? '12px' : '0'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{
                      background: `linear-gradient(135deg, #f59e0b 0%, ${themeColors.accent} 100%)`,
                      padding: '12px',
                      borderRadius: '12px',
                      marginRight: '12px',
                      fontSize: '20px'
                    }}>⚡</div>
                    <div>
                      <h3 style={{
                        fontSize: isMobile ? '16px' : '18px',
                        fontWeight: '600',
                        color: themeColors.white,
                        marginBottom: '4px'
                      }}>
                        Siemens AI NOC Automation
                      </h3>
                      <p style={{ fontSize: '14px', fontWeight: '500', color: '#f59e0b' }}>
                        Innovation Challenge Winner 🏆
                      </p>
                    </div>
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: 'rgba(255, 255, 255, 0.6)',
                    padding: '6px 12px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '20px'
                  }}>
                    Enterprise AI
                  </div>
                </div>

                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  marginBottom: '16px',
                  lineHeight: '1.5',
                  fontSize: isMobile ? '14px' : '15px'
                }}>
                  Innovation Challenge winning AI-powered NOC automation system. Successfully transitioned
                  from POC to production, enabling intelligent network operations with evidence logging.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['NOC Automation', 'Evidence Logging', 'Enterprise Integration', 'ML Monitoring'].map((tech, index) => (
                    <span key={tech} style={{
                      padding: '4px 8px',
                      background: `linear-gradient(135deg, #f59e0b 0%, ${themeColors.accent} 100%)`,
                      color: themeColors.white,
                      fontSize: '11px',
                      borderRadius: '6px',
                      fontWeight: '500'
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
      <section id="contact" style={{ padding: isMobile ? '40px 0' : '64px 0' }}>
        <div style={{ maxWidth: responsiveMaxWidth, margin: '0 auto', padding: responsivePadding }}>
          <div style={{
            ...glassmorphicStyle,
            padding: isMobile ? '24px' : '32px',
            textAlign: 'center'
          }}>
            <h2 style={{
              fontSize: isMobile ? '28px' : '36px',
              fontWeight: '700',
              color: themeColors.white,
              marginBottom: '16px'
            }}>
              Ready to Build AI Systems That Scale?
            </h2>

            <p style={{
              fontSize: isMobile ? '16px' : '20px',
              color: 'rgba(255, 255, 255, 0.8)',
              maxWidth: '800px',
              margin: '0 auto 32px',
              lineHeight: '1.6'
            }}>
              Let's discuss AI architecture opportunities, distributed systems challenges,
              or innovative projects that push the boundaries of enterprise AI.
            </p>

            <div style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              gap: '16px',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: '32px'
            }}>
              <a
                href="mailto:chauhan.hirendra@gmail.com"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: isMobile ? '14px 28px' : '16px 32px',
                  background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.primaryDark} 100%)`,
                  color: themeColors.white,
                  fontWeight: '600',
                  borderRadius: '12px',
                  boxShadow: `0 4px 20px rgba(99, 102, 241, 0.4)`,
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  minWidth: isMobile ? '200px' : 'auto',
                  justifyContent: 'center'
                }}
              >
                ✉️ Send Email
              </a>

              <a
                href="https://www.linkedin.com/in/hirendrac/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: isMobile ? '14px 28px' : '16px 32px',
                  background: `linear-gradient(135deg, ${themeColors.accent} 0%, ${themeColors.secondary} 100%)`,
                  color: themeColors.white,
                  fontWeight: '600',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  minWidth: isMobile ? '200px' : 'auto',
                  justifyContent: 'center'
                }}
              >
                🔗 LinkedIn Profile ↗
              </a>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: isMobile ? '8px' : '24px',
              color: 'rgba(255, 255, 255, 0.7)'
            }}>
              <span>📍 Fredericton, NB, Canada</span>
              <span>📞 +1-506-230-2198</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: isMobile ? '24px 0' : '32px 0' }}>
        <div style={{ maxWidth: responsiveMaxWidth, margin: '0 auto', padding: responsivePadding }}>
          <div style={{
            background: 'rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            padding: isMobile ? '16px' : '24px',
            textAlign: 'center',
            color: 'rgba(255, 255, 255, 0.6)',
            borderRadius: '16px',
            fontSize: isMobile ? '14px' : '16px'
          }}>
            <p>&copy; 2026 Hirendra Chauhan. Designed for performance, built with precision.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}