import { useState, useRef } from 'react';
import { callClaude } from '../utils/claude';

const inputStyle = {
  width: '100%', padding: '11px 14px', borderRadius: 10,
  border: '0.5px solid #d0d8e8', background: 'white',
  fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none',
  boxSizing: 'border-box', transition: 'border-color 0.2s',
};

const FIX_TYPES = [
  { value: 'full', label: '🔄 Poora Resume Improve Karo', desc: 'Complete rewrite with strong action verbs, better structure, and ATS optimization' },
  { value: 'summary', label: '📝 Summary / Objective Fix', desc: 'Make the professional summary more compelling and impactful' },
  { value: 'bullets', label: '💪 Achievement Bullets Strong Karo', desc: 'Transform weak bullets into quantified, powerful achievement statements' },
  { value: 'keywords', label: '🔑 ATS Keywords Add Karo', desc: 'Add relevant industry keywords to improve ATS match rate' },
  { value: 'format', label: '📐 Format aur Structure Fix', desc: 'Improve layout, sections ordering, and overall readability' },
];

export default function ResumeFixer({ onNavigate, showToast }) {
  const [resume, setResume] = useState('');
  const [jd, setJd] = useState('');
  const [fixType, setFixType] = useState('full');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const handleFile = (file) => {
    if (!file) return;
    if (file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => setResume(e.target.result);
      reader.readAsText(file);
      showToast('✅ File upload ho gayi!');
    } else {
      showToast('⚠ Abhi sirf .txt files support hain. Text paste karein.', 'warn');
    }
  };

  const fixResume = async () => {
    if (!resume.trim()) { showToast('⚠ Resume paste ya upload karo pehle!', 'warn'); return; }
    setLoading(true);
    setResult('');

    const fixDesc = FIX_TYPES.find(f => f.value === fixType)?.desc || '';
    const prompt = `Fix and significantly improve this resume.

Task: ${fixType} — ${fixDesc}
${jd ? `Target Role / JD:\n${jd}\n\n` : ''}
Current Resume:\n${resume}

Instructions:
1. Make every line stronger and more impactful
2. Use powerful action verbs (Led, Drove, Built, Optimized, Delivered, Spearheaded, etc.)
3. Quantify ALL achievements with numbers/percentages where possible
4. Add ATS-friendly keywords relevant to the role
5. Ensure clean, professional formatting with clear sections
6. Remove weak phrases like "responsible for", "helped with", "assisted in"
7. Make the summary punchy and role-specific

Output format:
--- IMPROVED RESUME ---
[Full improved resume text]

--- CHANGES MADE ---
[Bullet list of specific changes and why they improve the resume]

--- ATS KEYWORDS ADDED ---
[List of keywords added and which section they were added to]`;

    try {
      const resp = await callClaude(
        'You are a world-class resume writer and ATS optimization expert. Transform mediocre resumes into interview-winning documents.',
        [{ role: 'user', content: prompt }],
        1000
      );
      setResult(resp);
      showToast('✅ Resume successfully fix ho gaya!');
    } catch {
      showToast('Error aaya, dobara try karein.', 'error');
    }
    setLoading(false);
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    showToast('✅ Clipboard mein copy ho gaya!');
    setTimeout(() => setCopied(false), 2500);
  };

  const downloadResult = () => {
    const blob = new Blob([result], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'Fixed_Resume.txt';
    a.click(); URL.revokeObjectURL(url);
    showToast('✅ Fixed resume download ho gaya!');
  };

  return (
    <div style={{ paddingTop: 64, minHeight: '100vh', background: 'var(--bg-soft)' }}>
      <div className="container" style={{ padding: '3rem 2rem' }}>

        <div style={{ marginBottom: '2.5rem' }}>
          <button onClick={() => onNavigate('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blue-mid)', fontSize: 13, marginBottom: 12, fontFamily: 'var(--font-body)' }}>
            ← Wapas Home
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--pink-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>🔧</div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700 }}>AI Resume Fixer</h1>
              <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Purana resume AI se fix karaayein — interview-ready banayein</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1.1fr' : '1fr', gap: '1.5rem', alignItems: 'start' }}>
          {/* Input */}
          <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 20, padding: '1.75rem' }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: 'var(--pink-mid)' }}>📥 Resume Upload / Paste</div>

            {/* Upload zone */}
            <div
              onClick={() => fileRef.current.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
              style={{
                border: `1.5px dashed ${dragOver ? 'var(--blue-mid)' : 'var(--border)'}`,
                borderRadius: 14, padding: '1.5rem', textAlign: 'center',
                cursor: 'pointer', marginBottom: 14, background: dragOver ? 'var(--blue-light)' : 'var(--bg-soft)',
                transition: 'var(--transition)',
              }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>📁</div>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 4 }}>Click karein ya file drag karein</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>TXT files support hain • Ya neeche text paste karein</div>
              <input ref={fileRef} type="file" accept=".txt" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Resume Text *
              </label>
              <textarea value={resume} onChange={e => setResume(e.target.value)}
                placeholder="Apna current resume ka poora text yahan paste karein..."
                style={{ ...inputStyle, minHeight: 160, resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Target Role / Job Description (optional)
              </label>
              <textarea value={jd} onChange={e => setJd(e.target.value)}
                placeholder="Kis role ke liye fix karna hai? JD paste karein..."
                style={{ ...inputStyle, minHeight: 90, resize: 'vertical' }}
                onFocus={e => e.target.style.borderColor = 'var(--blue-mid)'}
                onBlur={e => e.target.style.borderColor = '#d0d8e8'} />
            </div>

            {/* Fix type selector */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Kya Improve Karna Hai?
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {FIX_TYPES.map(ft => (
                  <div key={ft.value} onClick={() => setFixType(ft.value)}
                    style={{
                      border: `${fixType === ft.value ? '2px' : '0.5px'} solid ${fixType === ft.value ? 'var(--pink-mid)' : 'var(--border)'}`,
                      borderRadius: 12, padding: '12px 14px', cursor: 'pointer',
                      background: fixType === ft.value ? 'var(--pink-light)' : 'white',
                      transition: 'var(--transition)',
                    }}>
                    <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{ft.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{ft.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn btn-primary btn-lg" onClick={fixResume} disabled={loading}
              style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.75 : 1, background: 'var(--pink-mid)' }}>
              {loading ? '⏳ AI Resume Fix kar raha hai...' : '🔧 AI se Resume Fix Karaayein →'}
            </button>
          </div>

          {/* Result */}
          {result && (
            <div style={{ background: 'white', border: '0.5px solid var(--border)', borderRadius: 20, padding: '1.75rem', position: 'sticky', top: 80 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--pink-mid)' }}>✅ Resume Fixed!</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-outline" style={{ padding: '7px 14px', fontSize: 12 }} onClick={copyResult}>
                    {copied ? '✅ Copied!' : '📋 Copy'}
                  </button>
                  <button className="btn btn-primary" style={{ padding: '7px 14px', fontSize: 12, background: 'var(--pink-mid)' }} onClick={downloadResult}>
                    ⬇ Download
                  </button>
                </div>
              </div>
              <div style={{
                fontFamily: 'monospace', fontSize: 12.5, lineHeight: 1.85,
                whiteSpace: 'pre-wrap', color: 'var(--text-primary)',
                maxHeight: 560, overflowY: 'auto',
                background: 'var(--bg-soft)', borderRadius: 12,
                padding: '1.25rem', border: '0.5px solid var(--border)',
              }}>
                {result}
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', fontSize: 13 }} onClick={() => onNavigate('ats-checker')}>
                  📊 ATS Score Check →
                </button>
                <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', fontSize: 13 }} onClick={() => setResult('')}>
                  🔄 Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
