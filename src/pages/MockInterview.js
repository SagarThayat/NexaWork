import { useState } from 'react';
import { callClaude, parseJSON } from '../utils/claude';

const ROLES = [
  { icon: '💻', title: 'Software Engineer', code: 'SDE', bg: 'var(--blue-light)', color: 'var(--blue-mid)' },
  { icon: '📋', title: 'Product Manager', code: 'PM', bg: 'var(--green-light)', color: 'var(--green-mid)' },
  { icon: '📊', title: 'Data Analyst', code: 'DA', bg: 'var(--amber-light)', color: 'var(--amber-mid)' },
  { icon: '📣', title: 'Marketing Manager', code: 'MKT', bg: 'var(--pink-light)', color: 'var(--pink-mid)' },
  { icon: '👥', title: 'HR Manager', code: 'HR', bg: 'var(--teal-light)', color: 'var(--teal-mid)' },
  { icon: '🎨', title: 'UI/UX Designer', code: 'UX', bg: '#F0EBFB', color: '#6B3DB5' },
  { icon: '💰', title: 'Finance Analyst', code: 'FIN', bg: '#FCEBEB', color: 'var(--danger)' },
  { icon: '📈', title: 'Sales Manager', code: 'SALES', bg: '#FFF8E6', color: '#946000' },
];

const LEVELS = ['Fresher (0-1 yr)', 'Junior (1-3 yr)', 'Mid (3-6 yr)', 'Senior (6+ yr)'];
const TYPES = ['Technical', 'Behavioral (HR)', 'Mixed (Both)', 'Case Study'];
const TOTAL_QUESTIONS = 5;

export default function MockInterview({ onNavigate, showToast }) {
  const [phase, setPhase] = useState('setup');
  const [selectedRole, setSelectedRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [level, setLevel] = useState('Junior (1-3 yr)');
  const [ivType, setIvType] = useState('Mixed (Both)');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [qCount, setQCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const role = customRole.trim() || selectedRole;

  const handleError = (err) => {
    console.error(err);
    const msg = err.message || '';
    if (msg.includes('API key missing')) {
      setErrorMsg('❌ API key set nahi hai! .env file mein REACT_APP_GEMINI_KEY daalo aur npm restart karo.');
    } else if (msg.includes('401') || msg.includes('auth')) {
      setErrorMsg('❌ API key invalid hai! aistudio.google.com/apikey se nayi key banao.');
    } else if (msg.includes('429')) {
      setErrorMsg('⚠️ Rate limit ho gaya. Thodi der baad try karo.');
    } else if (msg.includes('Failed to fetch') || msg.includes('NetworkError')) {
      setErrorMsg('❌ Network error! Internet connection check karo.');
    } else {
      setErrorMsg(`❌ Error: ${msg || 'Kuch problem aaya, dobara try karo.'}`);
    }
  };

  const startInterview = async () => {
    if (!role) { showToast('⚠ Pehle role chunein ya likhein!', 'warn'); return; }
    setErrorMsg('');
    setPhase('chat');
    setLoading(true);

    const sys = `You are a professional interviewer for the role: ${role}. Level: ${level}. Interview type: ${ivType}. 
Ask one focused, realistic interview question per turn. 
Start with a brief 1-line welcome, then ask Question 1. 
Keep responses concise (2-4 lines max). 
Respond in a mix of Hinglish (Hindi + English). 
Do NOT number questions explicitly; just ask naturally.`;

    try {
      const resp = await callClaude(sys, [{ role: 'user', content: 'Start the interview.' }]);
      const newMsg = { role: 'assistant', content: resp };
      setMessages([newMsg]);
      setHistory([newMsg]);
      setQCount(1);
    } catch (err) {
      handleError(err);
      setPhase('setup');
    }
    setLoading(false);
  };

  const sendAnswer = async () => {
    if (!input.trim() || loading) return;
    setErrorMsg('');
    const userMsg = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMsg];
    const newHistory = [...history, userMsg];
    setMessages(newMessages);
    setHistory(newHistory);
    setInput('');
    setLoading(true);

    if (qCount >= TOTAL_QUESTIONS) {
      await getFeedback(newHistory);
      return;
    }

    const sys = `You are interviewing for ${role} (${level}, ${ivType}). 
Give a very brief 1-line reaction to their answer (positive or constructive critique), then immediately ask the next interview question.
Keep it natural and concise. Respond in Hinglish.`;

    try {
      const resp = await callClaude(sys, newHistory);
      const aiMsg = { role: 'assistant', content: resp };
      setMessages(prev => [...prev, aiMsg]);
      setHistory(prev => [...prev, aiMsg]);
      setQCount(q => q + 1);
    } catch (err) {
      handleError(err);
    }
    setLoading(false);
  };

  const getFeedback = async (hist) => {
    setLoading(true);
    setErrorMsg('');
    const sys = `Evaluate this mock interview for the role of ${role}. 
Return ONLY a JSON object (no markdown, no extra text):
{
  "overall": <0-100>,
  "communication": <0-100>,
  "technical": <0-100>,
  "confidence": <0-100>,
  "problem_solving": <0-100>,
  "tips": [
    {"icon":"✅","type":"success","text":"<strength in Hinglish>"},
    {"icon":"⚠️","type":"warn","text":"<area to improve in Hinglish>"},
    {"icon":"💡","type":"info","text":"<actionable tip in Hinglish>"},
    {"icon":"🎯","type":"info","text":"<focus area in Hinglish>"}
  ],
  "summary": "<2-line overall assessment in Hinglish>"
}`;

    try {
      const resp = await callClaude(sys, hist);
      const data = parseJSON(resp);
      setResult(data);
      setPhase('result');
    } catch (err) {
      handleError(err);
    }
    setLoading(false);
  };

  const reset = () => {
    setPhase('setup'); setMessages([]); setHistory([]);
    setQCount(0); setResult(null); setInput('');
    setSelectedRole(''); setCustomRole(''); setErrorMsg('');
  };

  const inputStyle = {
    width: '100%', padding: '11px 14px', borderRadius: 10,
    border: '0.5px solid #d0d8e8', background: 'white',
    fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none', boxSizing: 'border-box',
  };

  return (
    <div style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg-soft)' }}>
      <div className="container" style={{ padding: '3rem 2rem' }}>

        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blue-mid)', fontSize: 13, marginBottom: 12, fontFamily: 'var(--font-body)' }}>
            ← Wapas Home
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>🎤</div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>AI Mock Interview</h1>
              <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Real interview questions, real-time AI feedback</p>
            </div>
          </div>
        </div>

        {/* Error Banner */}
        {errorMsg && (
          <div style={{
            background: '#FCEBEB', border: '1px solid #f5c6c6', borderRadius: 12,
            padding: '14px 18px', marginBottom: 20, fontSize: 14,
            color: 'var(--danger)', display: 'flex', gap: 10, alignItems: 'flex-start',
          }}>
            <span style={{ flexShrink: 0 }}>⛔</span>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Kuch galat hua</div>
              <div>{errorMsg}</div>
              {errorMsg.includes('API key') && (
                <div style={{ marginTop: 8, fontSize: 13, background: 'white', padding: '10px 14px', borderRadius: 8 }}>
                  <strong>Fix karo:</strong><br />
                  1. Project root mein <code>.env</code> file banao<br />
                  2. Usme likho: <code>REACT_APP_GEMINI_KEY=sk-ant-...</code><br />
                  3. Terminal mein <code>npm start</code> dobara run karo
                </div>
              )}
            </div>
          </div>
        )}

        {/* SETUP */}
        {phase === 'setup' && (
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 20, padding: '2rem' }}>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 16 }}>Role chunein</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10, marginBottom: 20 }}>
                {ROLES.map(r => (
                  <div key={r.code} onClick={() => { setSelectedRole(r.title); setCustomRole(''); }}
                    style={{
                      background: selectedRole === r.title ? r.bg : 'white',
                      border: `${selectedRole === r.title ? '2px' : '0.5px'} solid ${selectedRole === r.title ? r.color : 'var(--border)'}`,
                      borderRadius: 14, padding: '14px 10px', cursor: 'pointer',
                      textAlign: 'center', transition: 'var(--transition)',
                    }}>
                    <div style={{ fontSize: 24, marginBottom: 6 }}>{r.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: selectedRole === r.title ? r.color : 'var(--text-primary)' }}>{r.title}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Ya custom role likhein</label>
                <input value={customRole} onChange={e => { setCustomRole(e.target.value); setSelectedRole(''); }}
                  placeholder="e.g. DevOps Engineer, Content Writer, Data Scientist..." style={inputStyle} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 24 }}>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Experience Level</label>
                  <select value={level} onChange={e => setLevel(e.target.value)} style={inputStyle}>
                    {LEVELS.map(l => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Interview Type</label>
                  <select value={ivType} onChange={e => setIvType(e.target.value)} style={inputStyle}>
                    {TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ background: 'var(--blue-light)', borderRadius: 12, padding: '12px 16px', marginBottom: 20, fontSize: 13, color: 'var(--blue-mid)' }}>
                ℹ️ Interview mein {TOTAL_QUESTIONS} questions honge. End mein detailed score + feedback milega.
              </div>

              <button className="btn btn-primary btn-lg" onClick={startInterview} style={{ width: '100%', justifyContent: 'center' }}>
                🎤 Interview Shuru Karein →
              </button>
            </div>
          </div>
        )}

        {/* CHAT */}
        {phase === 'chat' && (
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 12, padding: '12px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Q {qCount}/{TOTAL_QUESTIONS}</div>
              <div style={{ flex: 1, height: 6, background: '#e8e8e8', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: `${(qCount / TOTAL_QUESTIONS) * 100}%`, height: '100%', background: 'var(--blue-mid)', transition: 'width 0.4s ease', borderRadius: 3 }} />
              </div>
              <span style={{ fontSize: 12, background: 'var(--blue-light)', color: 'var(--blue-mid)', padding: '3px 10px', borderRadius: 20, fontWeight: 500, whiteSpace: 'nowrap' }}>{role}</span>
              <button onClick={() => getFeedback(history)} style={{ background: 'none', border: '0.5px solid var(--border)', borderRadius: 8, padding: '6px 12px', fontSize: 12, cursor: 'pointer', color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>
                End →
              </button>
            </div>

            <div style={{
              background: 'white', border: '0.5px solid var(--border)', borderRadius: 18,
              padding: '1.25rem', minHeight: 340, maxHeight: 420,
              overflowY: 'auto', marginBottom: 12,
              display: 'flex', flexDirection: 'column', gap: 12,
            }}>
              {messages.map((m, i) => (
                <div key={i} style={{
                  maxWidth: '88%', padding: '12px 16px', fontSize: 14, lineHeight: 1.65,
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  background: m.role === 'user' ? 'var(--blue-light)' : 'var(--bg-soft)',
                  color: m.role === 'user' ? 'var(--blue-deep)' : 'var(--text-primary)',
                  borderRadius: m.role === 'user' ? '16px 4px 16px 16px' : '4px 16px 16px 16px',
                }}>
                  {m.content}
                </div>
              ))}
              {loading && (
                <div style={{ alignSelf: 'flex-start', background: 'var(--bg-soft)', padding: '12px 16px', borderRadius: '4px 16px 16px 16px', display: 'flex', gap: 5 }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--text-muted)', animation: `bounce 0.8s ${i * 0.15}s infinite` }} />
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendAnswer()}
                placeholder="Apna jawab likhein... (Enter dabayein)"
                disabled={loading}
                style={{ ...inputStyle, flex: 1 }} />
              <button onClick={sendAnswer} disabled={loading || !input.trim()} className="btn btn-primary" style={{ padding: '11px 20px', flexShrink: 0 }}>
                Send
              </button>
            </div>
          </div>
        )}

        {/* RESULT */}
        {phase === 'result' && result && (
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 20, padding: '2rem', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24, flexWrap: 'wrap' }}>
                <div style={{
                  width: 90, height: 90, borderRadius: '50%', flexShrink: 0,
                  background: result.overall >= 75 ? 'var(--teal-light)' : result.overall >= 50 ? 'var(--amber-light)' : '#FCEBEB',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  border: `3px solid ${result.overall >= 75 ? 'var(--success)' : result.overall >= 50 ? 'var(--amber-mid)' : 'var(--danger)'}`,
                }}>
                  <div style={{ fontSize: 28, fontWeight: 700, color: result.overall >= 75 ? 'var(--success)' : result.overall >= 50 ? 'var(--amber-mid)' : 'var(--danger)', lineHeight: 1 }}>{result.overall}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>/ 100</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Interview Complete! 🎉</div>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>{result.summary}</p>
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Score Breakdown</div>
                {[
                  { label: 'Communication', val: result.communication },
                  { label: 'Technical', val: result.technical },
                  { label: 'Confidence', val: result.confidence },
                  { label: 'Problem Solving', val: result.problem_solving },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', width: 120, flexShrink: 0 }}>{item.label}</div>
                    <div style={{ flex: 1, height: 8, background: '#e8e8e8', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{
                        width: `${item.val}%`, height: '100%', borderRadius: 4,
                        background: item.val >= 75 ? 'var(--success)' : item.val >= 50 ? 'var(--amber-mid)' : 'var(--danger)',
                        transition: 'width 1s ease',
                      }} />
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 600, width: 32, textAlign: 'right' }}>{item.val}</div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '0.5px solid var(--border)', paddingTop: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>AI Feedback</div>
                {(result.tips || []).map((tip, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: i < result.tips.length - 1 ? '0.5px solid var(--border)' : 'none', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 18, flexShrink: 0 }}>{tip.icon}</span>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{tip.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-outline" onClick={reset} style={{ flex: 1, justifyContent: 'center' }}>🔄 Dobara Karein</button>
              <button className="btn btn-primary" onClick={() => onNavigate('resume-builder')} style={{ flex: 1, justifyContent: 'center' }}>Resume Builder →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
