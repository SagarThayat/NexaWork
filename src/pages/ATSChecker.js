import { useState } from 'react';
import { callClaude, parseJSON } from '../utils/claude';

const inputStyle = {
  width: '100%', padding: '11px 14px', borderRadius: 10,
  border: '0.5px solid #d0d8e8', background: 'white',
  fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none',
  boxSizing: 'border-box', transition: 'border-color 0.2s',
};

export default function ATSChecker({ onNavigate, showToast }) {
  const [resume, setResume] = useState('');
  const [jd, setJd] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const checkATS = async () => {
    if (!resume.trim()) { showToast('⚠ Resume paste karo pehle!', 'warn'); return; }
    setLoading(true);
    setResult(null);

    const prompt = `Analyze this resume for ATS (Applicant Tracking System) compatibility.
${jd ? `Target Job Description:\n${jd}\n\n` : ''}
Resume:\n${resume}

Return ONLY a JSON object (no markdown, no extra text):
{
  "overall": <number 0-100>,
  "sections": {
    "keywords": <0-100>,
    "formatting": <0-100>,
    "experience": <0-100>,
    "skills": <0-100>,
    "education": <0-100>
  },
  "found_keywords": ["kw1","kw2","kw3","kw4","kw5","kw6"],
  "missing_keywords": ["mk1","mk2","mk3","mk4","mk5"],
  "strengths": ["strength1 in Hinglish","strength2","strength3"],
  "improvements": ["improvement1 in Hinglish","improvement2","improvement3","improvement4"],
  "summary": "<2-line overall assessment in Hinglish>"
}`;

    try {
      const resp = await callClaude(
        'You are an expert ATS analyst and resume optimization specialist.',
        [{ role: 'user', content: prompt }]
      );
      const data = parseJSON(resp);
      setResult(data);
      showToast('✅ ATS Analysis complete!');
    } catch {
      showToast('Error aaya, dobara try karein.', 'error');
    }
    setLoading(false);
  };

  const scoreColor = (v) => v >= 75 ? 'var(--success)' : v >= 50 ? 'var(--amber-mid)' : 'var(--danger)';
  const scoreBg = (v) => v >= 75 ? 'var(--teal-light)' : v >= 50 ? 'var(--amber-light)' : '#FCEBEB';
  const scoreLabel = (v) => v >= 80 ? 'Excellent ✨' : v >= 65 ? 'Good 👍' : v >= 50 ? 'Average ⚠️' : 'Needs Work 🔧';

  return (
    <div style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg-soft)' }}>
      <div className="container" style={{ padding: '3rem 2rem' }}>

        <div style={{ marginBottom: '2.5rem' }}>
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blue-mid)', fontSize: 13, marginBottom: 12, fontFamily: 'var(--font-body)' }}>
            ← Wapas Home
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--amber-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>📊</div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>ATS Score Checker</h1>
              <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Apna resume ATS ke liye kitna ready hai — janein</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1.2fr' : '1fr', gap: '1.5rem', alignItems: 'start' }}>
          {/* Input */}
          <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 20, padding: '1.75rem' }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: 'var(--amber-mid)' }}>📋 Resume Details</div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Apna Resume Paste Karein *
              </label>
              <textarea value={resume} onChange={e => setResume(e.target.value)}
                placeholder="Apna poora resume text yahan paste karein..."
                style={{ ...inputStyle, minHeight: 200, resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Job Description (Optional — Score zyada accurate hoga)
              </label>
              <textarea value={jd} onChange={e => setJd(e.target.value)}
                placeholder="Jis job ke liye apply kar rahe hain uski description paste karein..."
                style={{ ...inputStyle, minHeight: 120, resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 5 }}>💡 JD add karne se keyword matching aur better ho jata hai</div>
            </div>

            <button className="btn btn-primary btn-lg" onClick={checkATS} disabled={loading} style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.75 : 1, background: 'var(--amber-mid)' }}>
              {loading ? '⏳ ATS Analysis ho rahi hai...' : '🔍 ATS Score Check Karein →'}
            </button>

            {result && (
              <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', marginTop: 10 }} onClick={() => { onNavigate('resume-fixer'); }}>
                🔧 Resume Fix Karein →
              </button>
            )}
          </div>

          {/* Result */}
          {result && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Overall score */}
              <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 18, padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 16 }}>
                  <div style={{
                    width: 80, height: 80, borderRadius: '50%', flexShrink: 0,
                    background: scoreBg(result.overall),
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    border: `3px solid ${scoreColor(result.overall)}`,
                  }}>
                    <div style={{ fontSize: 26, fontWeight: 700, color: scoreColor(result.overall), lineHeight: 1 }}>{result.overall}</div>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>/ 100</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 600, color: scoreColor(result.overall), marginBottom: 4 }}>{scoreLabel(result.overall)}</div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{result.summary}</p>
                  </div>
                </div>

                {/* Section bars */}
                {Object.entries(result.sections || {}).map(([key, val]) => (
                  <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', width: 90, flexShrink: 0, textTransform: 'capitalize' }}>{key}</div>
                    <div style={{ flex: 1, height: 7, background: '#e8e8e8', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: `${val}%`, height: '100%', background: scoreColor(val), borderRadius: 3, transition: 'width 1s ease' }} />
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 600, width: 28, textAlign: 'right', color: scoreColor(val) }}>{val}</div>
                  </div>
                ))}
              </div>

              {/* Keywords */}
              <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 18, padding: '1.5rem' }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>🏷 Keywords Analysis</div>
                {result.found_keywords?.length > 0 && (
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ fontSize: 11, color: 'var(--success)', fontWeight: 600, marginBottom: 6 }}>✅ Found Keywords</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {result.found_keywords.map(k => (
                        <span key={k} style={{ background: 'var(--teal-light)', color: 'var(--success)', fontSize: 12, fontWeight: 500, padding: '4px 11px', borderRadius: 20 }}>✓ {k}</span>
                      ))}
                    </div>
                  </div>
                )}
                {result.missing_keywords?.length > 0 && (
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--danger)', fontWeight: 600, marginBottom: 6 }}>❌ Missing Keywords</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {result.missing_keywords.map(k => (
                        <span key={k} style={{ background: '#FCEBEB', color: 'var(--danger)', fontSize: 12, fontWeight: 500, padding: '4px 11px', borderRadius: 20 }}>✗ {k}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Strengths & Improvements */}
              <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 18, padding: '1.5rem' }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>💡 AI Suggestions</div>
                {result.strengths?.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '0.5px solid var(--border)', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 15, color: 'var(--success)', flexShrink: 0 }}>✅</span>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{s}</span>
                  </div>
                ))}
                {result.improvements?.map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: i < result.improvements.length - 1 ? '0.5px solid var(--border)' : 'none', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 15, color: 'var(--amber-mid)', flexShrink: 0 }}>⚠️</span>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
