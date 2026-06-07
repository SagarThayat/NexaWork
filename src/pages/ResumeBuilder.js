import { useState } from 'react';
import { callClaude } from '../utils/claude';

const inputStyle = {
  width: '100%', padding: '11px 14px', borderRadius: 10,
  border: '0.5px solid #d0d8e8', background: 'white',
  fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none',
  boxSizing: 'border-box', transition: 'border-color 0.2s',
};

const Field = ({ label, children }) => (
  <div style={{ marginBottom: 14 }}>
    <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</label>
    {children}
  </div>
);

export default function ResumeBuilder({ onNavigate, showToast }) {
  const [form, setForm] = useState({
    name: '', title: '', email: '', phone: '', city: '', linkedin: '', github: '',
    summary: '', experience: '', education: '', skills: '', projects: '', certs: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const buildResume = async () => {
    if (!form.name || !form.title) { showToast('⚠ Naam aur Job Title zaroori hain!', 'warn'); return; }
    setLoading(true);
    setResult('');
    const prompt = `Create a professional, ATS-optimized resume for this person. Make it polished, impactful, and ready to submit.

Details:
- Full Name: ${form.name}
- Target Role: ${form.title}
- Email: ${form.email} | Phone: ${form.phone}
- Location: ${form.city} | LinkedIn: ${form.linkedin} | GitHub: ${form.github}
- Professional Summary: ${form.summary}
- Work Experience: ${form.experience}
- Education: ${form.education}
- Technical Skills: ${form.skills}
- Projects: ${form.projects}
- Certifications: ${form.certs}

Instructions:
1. Use strong action verbs (Led, Built, Increased, Optimized, Delivered, etc.)
2. Quantify achievements wherever possible (%, numbers, scale)
3. Include relevant ATS keywords for ${form.title} role
4. Format clearly with sections: Contact | Summary | Experience | Education | Skills | Projects | Certifications
5. Keep it concise yet comprehensive
6. After the resume, add a section "--- AI TIPS ---" with 3 specific improvement suggestions

Return as clean plain text with clear section headers.`;

    try {
      const resp = await callClaude(
        'You are an expert resume writer and ATS optimization specialist with 10+ years of experience helping candidates land top jobs.',
        [{ role: 'user', content: prompt }],
        1000
      );
      setResult(resp);
      showToast('✅ Resume successfully ban gaya!');
    } catch {
      showToast('Error aaya, dobara try karein.', 'error');
    }
    setLoading(false);
  };

  const copyResume = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    showToast('✅ Resume clipboard mein copy ho gaya!');
    setTimeout(() => setCopied(false), 2500);
  };

  const downloadResume = () => {
    const blob = new Blob([result], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${form.name.replace(/\s+/g, '_')}_Resume.txt`;
    a.click(); URL.revokeObjectURL(url);
    showToast('✅ Resume download ho gaya!');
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
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>📄</div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>AI Resume Builder</h1>
              <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Professional, ATS-optimized resume banayein minutes mein</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1fr' : '1fr', gap: '1.5rem', alignItems: 'start' }}>
          {/* Form */}
          <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 20, padding: '1.75rem' }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 18, color: 'var(--blue-deep)' }}>📋 Apni details bharein</div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="Pura naam *"><input value={form.name} onChange={set('name')} placeholder="Rahul Sharma" style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} /></Field>
              <Field label="Target Job Title *"><input value={form.title} onChange={set('title')} placeholder="Software Engineer" style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} /></Field>
              <Field label="Email"><input value={form.email} onChange={set('email')} placeholder="rahul@gmail.com" style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} /></Field>
              <Field label="Phone"><input value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} /></Field>
              <Field label="City"><input value={form.city} onChange={set('city')} placeholder="Mumbai, India" style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} /></Field>
              <Field label="LinkedIn"><input value={form.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/in/rahul" style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} /></Field>
            </div>

            <Field label="Professional Summary">
              <textarea value={form.summary} onChange={set('summary')} placeholder="2-3 lines mein apna overview likhein — experience, key skills aur goals..." style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
            </Field>
            <Field label="Work Experience">
              <textarea value={form.experience} onChange={set('experience')} placeholder="Company, Role, Duration — key achievements likhein (bullet points mein)..." style={{ ...inputStyle, minHeight: 100, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
            </Field>
            <Field label="Education">
              <textarea value={form.education} onChange={set('education')} placeholder="Degree, College, Year, CGPA / Percentage..." style={{ ...inputStyle, minHeight: 70, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
            </Field>
            <Field label="Technical Skills">
              <input value={form.skills} onChange={set('skills')} placeholder="Python, React, SQL, AWS, Node.js, Leadership..." style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
            </Field>
            <Field label="Projects (optional)">
              <textarea value={form.projects} onChange={set('projects')} placeholder="Project naam, tech used, aur impact..." style={{ ...inputStyle, minHeight: 70, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
            </Field>
            <Field label="Certifications (optional)">
              <input value={form.certs} onChange={set('certs')} placeholder="AWS Certified, Google Analytics, PMP..." style={inputStyle} onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'} onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
            </Field>

            <button className="btn btn-primary btn-lg" onClick={buildResume} disabled={loading} style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.75 : 1 }}>
              {loading ? '⏳ AI Resume bana raha hai...' : '✨ AI se Resume Banayein →'}
            </button>
          </div>

          {/* Result */}
          {result && (
            <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 20, padding: '1.75rem', position: 'sticky', top: 80 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--green-mid)' }}>✅ Resume Ready!</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-outline" style={{ padding: '7px 14px', fontSize: 12 }} onClick={copyResume}>
                    {copied ? '✅ Copied!' : '📋 Copy'}
                  </button>
                  <button className="btn btn-primary" style={{ padding: '7px 14px', fontSize: 12 }} onClick={downloadResume}>
                    ⬇ Download
                  </button>
                </div>
              </div>
              <div style={{
                fontFamily: 'monospace', fontSize: 12.5, lineHeight: 1.85,
                whiteSpace: 'pre-wrap', color: 'var(--text-primary)',
                maxHeight: 580, overflowY: 'auto',
                background: 'var(--bg-soft)', borderRadius: 12,
                padding: '1.25rem', border: '0.5px solid var(--border)',
              }}>
                {result}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', fontSize: 13 }} onClick={() => onNavigate('ats-checker')}>
                  📊 ATS Score Check →
                </button>
                <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', fontSize: 13 }} onClick={() => onNavigate('resume-fixer')}>
                  🔧 Resume Fix →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
