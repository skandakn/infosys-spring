import React, { useState } from 'react';
import { BottomNav } from './AppShellLoader';
import { BrandMark } from './BrandMark';

export function CoursePage({
  certData,
  onBack,
  onViewCertificate,
  onDownloadCertificate,
  onOpenAssistant,
  onReplayIntro,
  onOpenCustomize,
}) {
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [showCurators, setShowCurators] = useState(false);
  const [showProgressTip, setShowProgressTip] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSyllabus, setShowSyllabus] = useState(false);
  const [ripplingBtn, setRipplingBtn] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const triggerRipple = (key, cb) => {
    setRipplingBtn(key);
    setTimeout(() => setRipplingBtn(null), 450);
    setTimeout(() => cb(), 120);
  };

  const modules = [
    { title: '1. Centralized vs Distributed Version Control', duration: '40m', done: true },
    { title: '2. Git Setup, Snapshots & Staging Area', duration: '50m', done: true },
    { title: '3. Branching, Merging & History Inspection', duration: '1h 05m', done: true },
    { title: '4. Remote Repositories, Push, Pull & Collaboration', duration: '1h 05m', done: true },
  ];

  return (
    <div
      style={{
        minHeight: '100dvh',
        backgroundColor: '#000028',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Fraud Alert Banner */}
      <div
        style={{
          backgroundColor: '#61edc8',
          color: '#000028',
          padding: '10px 12px 11px',
        }}
      >
        <div
          style={{
            fontSize: 19,
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: 4,
          }}
        >
          Fraud Alert
        </div>
        <div
          style={{
            fontSize: 13.5,
            fontWeight: 400,
            lineHeight: 1.32,
          }}
        >
          Infosys Springboard never charges any fee for its programs, courses, initiatives, internships. Beware
          of fraudulent claims.
        </div>
      </div>

      {/* Sticky Top Navigation Bar */}
      <header
        style={{
          height: 54,
          backgroundColor: '#000028',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 12px 0 14px',
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <button
            onClick={onBack}
            aria-label="Back"
            style={{
              background: 'none',
              border: 'none',
              padding: 4,
              marginLeft: -4,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M19 12H5M5 12L12 19M5 12L12 5"
                stroke="#61edc8"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <BrandMark variant="nav" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button
            onClick={() => {
              setShowNotifications(false);
              setShowSearch((s) => !s);
            }}
            aria-label="Search courses"
            style={{
              background: 'none',
              border: 'none',
              padding: 4,
              display: 'inline-flex',
              cursor: 'pointer',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="#61edc8" strokeWidth="2.1" />
              <path d="M20 20L16.5 16.5" stroke="#61edc8" strokeWidth="2.1" strokeLinecap="round" />
            </svg>
          </button>

          <button
            onClick={() => {
              setShowSearch(false);
              setShowNotifications((n) => !n);
            }}
            aria-label="Notifications"
            style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              padding: 4,
              display: 'inline-flex',
              cursor: 'pointer',
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
                stroke="#61edc8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.73 21a2 2 0 0 1-3.46 0"
                stroke="#61edc8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              style={{
                position: 'absolute',
                top: -2,
                right: -3,
                minWidth: 18,
                height: 18,
                borderRadius: 9,
                backgroundColor: '#a930bd',
                color: '#ffffff',
                fontSize: 10.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 4px',
              }}
            >
              4
            </span>
          </button>

          <div
            onClick={onOpenCustomize}
            title="Profile & Assignment Settings"
            style={{
              width: 26,
              height: 26,
              borderRadius: '50%',
              backgroundColor: '#d9cef3',
              color: '#5a3999',
              fontSize: 12.5,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            {(certData.recipient || 'S').charAt(0).toUpperCase()}
          </div>
        </div>

        {showSearch && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: '#090b38',
              padding: '10px 14px',
              borderBottom: '1px solid #262a68',
              zIndex: 30,
            }}
          >
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Infosys Springboard courses, skills, certificates..."
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: 6,
                border: '1px solid #61edc8',
                backgroundColor: '#000028',
                color: '#ffffff',
                fontSize: 13.5,
                outline: 'none',
              }}
            />
            {searchQuery.trim() && (
              <div style={{ marginTop: 8, fontSize: 12.5, color: '#c9d4ef', padding: '4px 2px' }}>
                Showing result: <strong style={{ color: '#61edc8' }}>{certData.course}</strong> (Completed)
              </div>
            )}
          </div>
        )}

        {showNotifications && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              right: 10,
              width: 300,
              backgroundColor: '#ffffff',
              borderRadius: 8,
              boxShadow: '0 10px 30px rgba(0, 0, 30, 0.35)',
              border: '1px solid #d7dce8',
              zIndex: 30,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '10px 14px',
                backgroundColor: '#000028',
                color: '#ffffff',
                fontSize: 13.5,
                fontWeight: 600,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span>Notifications (4)</span>
              <button
                onClick={() => setShowNotifications(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#61edc8',
                  cursor: 'pointer',
                  fontSize: 12,
                }}
              >
                Close
              </button>
            </div>
            {[
              {
                title: `Certificate ready: "${certData.course}"`,
                sub: 'Tap to view your completion certificate',
                action: () => {
                  setShowNotifications(false);
                  onViewCertificate();
                },
              },
              { title: 'Course progress synced (100%)', sub: 'Status updated to Completed' },
              { title: 'Git & Version Control badge earned', sub: 'Added to your learner profile' },
              { title: 'Welcome to Infosys Springboard Learning Hub', sub: 'Digital Assistant is ready to help' },
            ].map((item, idx) => (
              <div
                key={idx}
                onClick={item.action}
                style={{
                  padding: '10px 14px',
                  borderBottom: idx < 3 ? '1px solid #eef0f5' : 'none',
                  cursor: item.action ? 'pointer' : 'default',
                }}
              >
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#000028' }}>{item.title}</div>
                <div style={{ fontSize: 11.5, color: '#5a607a', marginTop: 2 }}>{item.sub}</div>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Main Content Container */}
      <main
        style={{
          flex: 1,
          margin: '4px 7px 0',
          backgroundColor: '#f3f3ee',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            backgroundColor: '#ffffff',
            borderTop: '2.5px solid #ffffff',
            borderLeft: '2.5px solid #ffffff',
            borderRight: '2.5px solid #ffffff',
          }}
        >
          {/* Course Hero Card with Isometric Stacks + Red/Green Git Artwork */}
          <section
            style={{
              position: 'relative',
              minHeight: 196,
              overflow: 'hidden',
              backgroundColor: '#b5b5b7',
            }}
          >
            <svg
              viewBox="0 0 400 210"
              preserveAspectRatio="xMidYMid slice"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
            >
              <rect width="400" height="210" fill="#c2c2c4" />

              {/* Isometric pipeline ribbons matching f_032 / f_034 */}
              <polygon points="0,12 195,125 182,140 0,34" fill="#a83526" />
              <polygon points="105,0 310,120 298,134 90,14" fill="#468e61" />
              <polygon points="0,105 260,210 232,210 0,124" fill="#b7aa3a" opacity="0.85" />

              {/* Isometric stacked sheets (top-left, bottom-left, bottom-right) */}
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={`tl-${i}`} transform={`translate(28, ${32 - i * 6})`}>
                  <polygon points="0,14 28,0 56,14 28,28" fill="#e5e6e8" stroke="#9ea0a6" strokeWidth="1" />
                  <polygon points="0,14 28,28 28,33 0,19" fill="#5e9b6e" />
                </g>
              ))}
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={`bl-${i}`} transform={`translate(105, ${188 - i * 6})`}>
                  <polygon points="0,14 32,0 64,14 32,28" fill="#e5e6e8" stroke="#9ea0a6" strokeWidth="1" />
                  <polygon points="0,14 32,28 32,33 0,19" fill="#49875b" />
                </g>
              ))}
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={`br-${i}`} transform={`translate(292, ${186 - i * 6})`}>
                  <polygon points="0,14 34,0 68,14 34,28" fill="#e5e6e8" stroke="#9ea0a6" strokeWidth="1" />
                  <polygon points="0,14 34,28 34,33 0,19" fill="#5e9b6e" />
                </g>
              ))}

              {/* Center-left Git Red Diamond Mark */}
              <g transform="translate(154, 108) rotate(45)">
                <rect x="-36" y="-36" width="72" height="72" rx="9" fill="#9c2d1f" />
                <line x1="-20" y1="-18" x2="20" y2="-18" stroke="#d5d5d7" strokeWidth="7.5" strokeLinecap="round" />
                <line x1="0" y1="-18" x2="0" y2="20" stroke="#d5d5d7" strokeWidth="7.5" strokeLinecap="round" />
                <circle cx="-20" cy="-18" r="7.5" fill="#d5d5d7" />
                <circle cx="0" cy="20" r="7.5" fill="#d5d5d7" />
                <circle cx="20" cy="-18" r="7.5" fill="#d5d5d7" />
              </g>

              {/* Bold lowercase 'git' serif wordmark */}
              <text
                x="212"
                y="148"
                fill="#1b150e"
                fontFamily="Georgia, 'Playfair Display', serif"
                fontWeight="800"
                fontSize="98"
                letterSpacing="-3"
              >
                git
              </text>
            </svg>

            {/* Dark Overlay Gradient */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(18, 18, 22, 0.36) 0%, rgba(16, 16, 20, 0.56) 55%, rgba(10, 10, 14, 0.74) 100%)',
              }}
            />

            {/* Hero Copy */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                padding: '32px 16px 14px',
                color: '#ffffff',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <h1
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    lineHeight: 1.25,
                    letterSpacing: '-0.2px',
                    margin: 0,
                  }}
                >
                  {certData.course}
                </h1>
                <div style={{ position: 'relative' }}>
                  <button
                    onClick={() => setShowMenu((m) => !m)}
                    aria-label="Course options"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ffffff',
                      padding: '2px 4px',
                      cursor: 'pointer',
                      display: 'inline-flex',
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
                      <circle cx="12" cy="5" r="2" />
                      <circle cx="12" cy="12" r="2" />
                      <circle cx="12" cy="19" r="2" />
                    </svg>
                  </button>

                  {showMenu && (
                    <div
                      style={{
                        position: 'absolute',
                        right: 0,
                        top: 28,
                        width: 205,
                        backgroundColor: '#ffffff',
                        color: '#000028',
                        borderRadius: 6,
                        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                        overflow: 'hidden',
                        zIndex: 40,
                      }}
                    >
                      {[
                        { label: 'View Certificate', fn: onViewCertificate },
                        { label: 'Download Certificate PDF', fn: onDownloadCertificate },
                        { label: 'Open Digital Assistant', fn: onOpenAssistant },
                        { label: 'Replay Intro Sequence', fn: onReplayIntro },
                        { label: 'Customize Assignment Info', fn: onOpenCustomize },
                      ].map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setShowMenu(false);
                            opt.fn();
                          }}
                          style={{
                            width: '100%',
                            textAlign: 'left',
                            padding: '10px 14px',
                            background: '#ffffff',
                            border: 'none',
                            borderBottom: idx < 4 ? '1px solid #eef0f4' : 'none',
                            fontSize: 13,
                            color: '#000028',
                            cursor: 'pointer',
                          }}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <p
                style={{
                  marginTop: 14,
                  fontSize: 15,
                  lineHeight: 1.44,
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.96)',
                }}
              >
                {expandedDesc ? (
                  <>
                    Version Control with Git is a comprehensive course that covers all aspects of
                    using Git for version control. Participants will learn about centralized and
                    distributed workflows, branching, merging, conflict resolution, and remote
                    repository collaboration.{' '}
                  </>
                ) : (
                  <>
                    Version Control with Git is a comprehensive course that covers all aspects of
                    using Git for version control. Participants will learn about centralized and
                    distribute...
                  </>
                )}
                <button
                  onClick={() => setExpandedDesc((e) => !e)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: 13.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  {expandedDesc ? 'Less' : 'More'}
                </button>
              </p>
            </div>
          </section>

          {/* Start Button Bar */}
          <div style={{ padding: '10px 6px 12px', backgroundColor: '#ffffff' }}>
            <button
              onClick={() => setShowSyllabus(true)}
              style={{
                width: '100%',
                height: 42,
                backgroundColor: '#61edc8',
                color: '#000028',
                border: 'none',
                borderRadius: 4,
                fontSize: 15,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Start
            </button>
          </div>

          {/* Learning Progress Card */}
          <div style={{ padding: '0 6px 14px', backgroundColor: '#ffffff' }}>
            <div
              style={{
                border: '1.5px solid #a09eb4',
                borderRadius: 6,
                padding: '15px 15px 12px',
                backgroundColor: '#ffffff',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: '#000028' }}>
                    Learning Progress
                  </span>
                  <button
                    onClick={() => setShowProgressTip((p) => !p)}
                    aria-label="Learning progress info"
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      display: 'inline-flex',
                      cursor: 'pointer',
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9.5" stroke="#000028" strokeWidth="1.9" />
                      <path
                        d="M9.75 9.25a2.35 2.35 0 0 1 4.55.8c0 1.4-2.2 1.9-2.2 3.1"
                        stroke="#000028"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <circle cx="12.1" cy="16.5" r="1.1" fill="#000028" />
                    </svg>
                  </button>
                </div>

                <div
                  style={{
                    flex: 1,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: '#ece7f6',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: 999,
                      backgroundColor: '#a930bd',
                    }}
                  />
                </div>
              </div>

              {showProgressTip && (
                <div
                  style={{
                    marginTop: 8,
                    padding: '8px 10px',
                    backgroundColor: '#f3f1fb',
                    borderRadius: 4,
                    fontSize: 12,
                    color: '#000028',
                  }}
                >
                  All required modules and assessments for this course are 100% complete.
                </div>
              )}

              <div style={{ marginTop: 14, fontSize: 14.5, color: '#000028' }}>
                <strong style={{ fontWeight: 700 }}>Status:</strong> Completed
              </div>

              <div
                style={{
                  marginTop: 8,
                  fontSize: 12.5,
                  color: '#2c2e48',
                  paddingBottom: 6,
                  borderBottom: '1px solid #9fa4b5',
                }}
              >
                Your progress was automatically captured from its source.
              </div>

              <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <svg width="26" height="22" viewBox="0 0 28 24" fill="none">
                  <rect x="2" y="3" width="22" height="15" rx="1.8" stroke="#000028" strokeWidth="1.8" />
                  <line x1="6" y1="8" x2="15" y2="8" stroke="#000028" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="6" y1="12" x2="13" y2="12" stroke="#000028" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="19" cy="14.5" r="3.5" fill="#ffffff" stroke="#000028" strokeWidth="1.7" />
                  <path d="M17.5 17.5L16.8 22L19 20.6L21.2 22L20.5 17.5" stroke="#000028" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span style={{ fontSize: 15, fontWeight: 700, color: '#000028' }}>
                  Completion Certificate
                </span>
              </div>

              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  gap: 14,
                  paddingRight: 2,
                }}
              >
                <button
                  className={`icon-action-btn ${ripplingBtn === 'view' ? 'rippling' : ''}`}
                  onClick={() => triggerRipple('view', onViewCertificate)}
                  aria-label="View Completion Certificate"
                  title="View Certificate"
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 5C6.5 5 2 9.5 1 12c1 2.5 5.5 7 11 7s10-4.5 11-7c-1-2.5-5.5-7-11-7z"
                      fill="#000028"
                    />
                    <circle cx="12" cy="12" r="3.6" fill="#ffffff" />
                    <circle cx="12" cy="12" r="1.7" fill="#000028" />
                  </svg>
                </button>

                <button
                  className={`icon-action-btn ${ripplingBtn === 'download' ? 'rippling' : ''}`}
                  onClick={() => triggerRipple('download', onDownloadCertificate)}
                  aria-label="Download Completion Certificate"
                  title="Download Certificate PDF"
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"
                      fill="#000028"
                    />
                    <path d="M12 16.5l-3.6-3.6h2.2V9.5h2.8v3.4h2.2L12 16.5z" fill="#ffffff" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Warm Off-White Section */}
        <section
          style={{
            backgroundColor: '#f3f3ee',
            padding: '14px 12px 24px',
            flex: 1,
          }}
        >
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#000028', margin: 0 }}>
            Authors/Creators
          </h2>

          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#e7dcf5',
                color: '#4b4363',
                fontSize: 14,
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              PH
            </div>
            <span style={{ fontSize: 14.5, color: '#4c516d' }}>{certData.author}</span>
          </div>

          <div style={{ marginTop: 20, textAlign: 'center' }}>
            <button
              onClick={() => setShowCurators((s) => !s)}
              style={{
                background: 'none',
                border: 'none',
                color: '#585785',
                fontSize: 14,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
                padding: '6px 10px',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  transform: showCurators ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                  fontSize: 11,
                }}
              >
                ▼
              </span>
              <span>Show Curators/Contacts</span>
            </button>

            {showCurators && (
              <div
                style={{
                  marginTop: 10,
                  padding: '10px 12px',
                  backgroundColor: '#ffffff',
                  border: '1px solid #dcdce6',
                  borderRadius: 6,
                  textAlign: 'left',
                  fontSize: 13,
                  color: '#2b2e4a',
                }}
              >
                <div>
                  <strong>Curator:</strong> Infosys Springboard Curriculum Team
                </div>
                <div style={{ marginTop: 4 }}>
                  <strong>Support:</strong> support@infosys-springboard.app
                </div>
              </div>
            )}
          </div>

          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#000028', marginTop: 22 }}>
            At a glance
          </h2>

          <div
            style={{
              marginTop: 14,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              fontSize: 14.5,
              color: '#000028',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#000028">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
                <rect
                  x="15.5"
                  y="2.5"
                  width="6"
                  height="6"
                  rx="1"
                  transform="rotate(28 18.5 5.5)"
                />
              </svg>
              <span>Course</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#000028" strokeWidth="2" />
                <path d="M12 7v5l3.5 2" stroke="#000028" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>{certData.duration}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#000028">
                <rect x="4" y="14" width="3.5" height="6" rx="0.8" />
                <rect x="10.2" y="10" width="3.5" height="10" rx="0.8" />
                <rect x="16.5" y="5" width="3.5" height="15" rx="0.8" fill="#c7cad8" />
              </svg>
              <span>Beginner Level</span>
            </div>

            {/* Credit-card / Free icon matching f_034.png */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="2.5" y="5" width="19" height="14" rx="2.2" stroke="#000028" strokeWidth="2" />
                <line x1="2.5" y1="10" x2="21.5" y2="10" stroke="#000028" strokeWidth="2" />
              </svg>
              <span>Free</span>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Bar matching f_034 */}
      <BottomNav />

      {showSyllabus && (
        <div
          onClick={() => setShowSyllabus(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 40, 0.55)',
            zIndex: 70,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 480,
              backgroundColor: '#ffffff',
              borderTopLeftRadius: 14,
              borderTopRightRadius: 14,
              padding: '18px 16px 24px',
              boxShadow: '0 -8px 30px rgba(0,0,0,0.28)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: 16.5, fontWeight: 700, color: '#000028' }}>
                Course Modules (Completed)
              </h3>
              <button
                onClick={() => setShowSyllabus(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#585785',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
            </div>
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {modules.map((mod, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 6,
                    backgroundColor: '#f5f6fa',
                    fontSize: 13.5,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, color: '#000028' }}>{mod.title}</div>
                    <div style={{ fontSize: 12, color: '#5c627c', marginTop: 2 }}>{mod.duration}</div>
                  </div>
                  <span
                    style={{
                      backgroundColor: '#61edc8',
                      color: '#000028',
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: 12,
                    }}
                  >
                    Done
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
