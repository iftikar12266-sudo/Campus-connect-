'use client';

import { useEffect, useMemo, useState } from 'react';
import { BookOpen, GraduationCap, FileText, Download, Search, Mail, Phone, Menu, X, ShieldCheck, ArrowUpRight, BookMarked, LibraryBig } from 'lucide-react';
import { getSupabase } from '@/lib/supabase';

type Resource = { id: string; title: string; semester: number; subject: string; resource_type: 'pyq'|'syllabus'; year: number|null; file_path: string; description: string|null; created_at: string };
const semesters = [1,2,3,4,5,6,7];

export default function Home() {
  const [resources,setResources] = useState<Resource[]>([]);
  const [semester,setSemester] = useState('all');
  const [kind,setKind] = useState('all');
  const [search,setSearch] = useState('');
  const [loading,setLoading] = useState(true);
  const [menuOpen,setMenuOpen] = useState(false);
  const [configError,setConfigError] = useState(false);

  useEffect(() => {
    let alive = true;
    try {
      const supabase = getSupabase();
      supabase.from('resources').select('*').eq('is_published',true).order('created_at',{ascending:false}).then(({data,error}) => {
        if (!alive) return;
        if (error) console.error(error);
        setResources((data as Resource[]) || []); setLoading(false);
      });
    } catch { setConfigError(true); setLoading(false); }
    return () => { alive = false; };
  },[]);

  const filtered = useMemo(() => resources.filter(r =>
    (semester === 'all' || String(r.semester) === semester) &&
    (kind === 'all' || r.resource_type === kind) &&
    `${r.title} ${r.subject} ${r.year ?? ''}`.toLowerCase().includes(search.toLowerCase())
  ),[resources,semester,kind,search]);

  async function download(resource: Resource) {
    try {
      const {data,error} = await getSupabase().storage.from('academic-resources').createSignedUrl(resource.file_path,60);
      if (error || !data?.signedUrl) throw error || new Error('Could not create download link');
      window.open(data.signedUrl,'_blank','noopener,noreferrer');
    } catch (e) { alert(e instanceof Error ? e.message : 'Unable to open this file.'); }
  }

  return <main>
    <header className="topbar"><a className="brand" href="#home"><span className="brand-icon"><GraduationCap size={25}/></span><span>CAMPUS <b>CONNECT</b><small>YOUR ACADEMIC RESOURCE HUB</small></span></a>
      <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?'nav open':'nav'}><a href="#resources" onClick={()=>setMenuOpen(false)}>Resources</a><a href="#about" onClick={()=>setMenuOpen(false)}>About</a><a href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a><a className="admin-link" href="/admin">Admin Login <ShieldCheck size={15}/></a></nav>
    </header>

    <section className="hero" id="home"><div className="hero-glow"/><div className="hero-content"><div className="eyebrow"><span/> BUILT FOR ASSAM UNIVERSITY STUDENTS</div><h1>Your semester.<br/><em>Your resources.</em><br/>All in one place.</h1><p>Find previous-year question papers and subject-wise syllabuses for FYUGP Semester 1 to 7 — simple, organised and accessible.</p><div className="hero-actions"><a className="btn primary" href="#resources">Explore resources <ArrowUpRight size={17}/></a><a className="btn ghost" href="#about">Meet the founder</a></div><div className="hero-note"><span className="note-icon"><BookOpen size={17}/></span> PYQs · 2023 / 2024 / 2025 <i/> All seven semesters</div></div>
      <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="book-stack"><div className="book book-back"><span>LEARN</span></div><div className="book book-mid"><span>GROW</span></div><div className="book book-front"><GraduationCap size={54}/><strong>CAMPUS<br/>CONNECT</strong><small>KNOWLEDGE OPENS DOORS</small></div></div><div className="floating-card card-top"><FileText size={18}/><span><b>Previous Year Papers</b><small>2023 · 2024 · 2025</small></span></div><div className="floating-card card-bottom"><BookMarked size={18}/><span><b>Subject-wise syllabus</b><small>Semester 1–7</small></span></div></div>
    </section>

    <section className="stats"><div><b>07</b><span>SEMESTERS</span></div><div><b>03</b><span>PYQ YEARS</span></div><div><b>01</b><span>RESOURCE HUB</span></div><div><b>100%</b><span>STUDENT FOCUSED</span></div></section>

    <section className="section resources-section" id="resources"><div className="section-heading"><div><div className="eyebrow dark">THE RESOURCE LIBRARY</div><h2>Find what you<br/><em>need to prepare.</em></h2></div><p>Choose your semester, pick a subject and access the material you need. New resources will be added regularly.</p></div>
      <div className="filters"><div className="searchbox"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search subject or paper..."/></div><select aria-label="Filter semester" value={semester} onChange={e=>setSemester(e.target.value)}><option value="all">All semesters</option>{semesters.map(s=><option key={s} value={s}>Semester {s}</option>)}</select><select aria-label="Filter resource type" value={kind} onChange={e=>setKind(e.target.value)}><option value="all">All resources</option><option value="pyq">Question papers</option><option value="syllabus">Syllabus</option></select></div>
      {configError ? <div className="empty-state"><LibraryBig size={32}/><h3>Resource library is being set up</h3><p>Campus Connect is ready for its database connection. Once the admin setup is complete, uploaded PDFs will appear here.</p></div> : loading ? <div className="empty-state">Loading resources…</div> : filtered.length===0 ? <div className="empty-state"><LibraryBig size={34}/><h3>{resources.length===0?'Your resource library starts here.':'No matching resources found.'}</h3><p>{resources.length===0?'Question papers and syllabuses uploaded by the Campus Connect admin will appear here.':'Try changing your search or filters.'}</p></div> : <div className="resource-grid">{filtered.map(r=><article className="resource-card" key={r.id}><div className="resource-icon">{r.resource_type==='pyq'?<FileText/>:<BookMarked/>}</div><span className="tag">{r.resource_type==='pyq'?'QUESTION PAPER':'SYLLABUS'}</span><h3>{r.title}</h3><p>{r.subject} · Semester {r.semester}</p><div className="resource-foot"><span>{r.year || 'Current'}</span><button onClick={()=>download(r)}>Open PDF <Download size={15}/></button></div></article>)}</div>}
      <div className="resource-hint"><ShieldCheck size={17}/> Are you the administrator? <a href="/admin">Sign in to upload resources <ArrowUpRight size={14}/></a></div>
    </section>

    <section className="semester-band"><div className="band-copy"><div className="eyebrow">YOUR ACADEMIC JOURNEY</div><h2>Seven semesters.<br/><em>One connected campus.</em></h2><p>From your first semester to your seventh, find your academic resources in one organised place.</p></div><div className="semester-list">{semesters.map(s=><a key={s} href="#resources" onClick={()=>setSemester(String(s))}><span>0{s}</span> Semester {s}<ArrowUpRight size={16}/></a>)}</div></section>

    <section className="about section" id="about"><div className="founder-visual"><div className="founder-frame"><div className="founder-placeholder"><GraduationCap size={68}/><span>FOUNDER</span></div><div className="founder-caption">CAMPUS CONNECT <b>· EST. 2026</b></div></div><div className="founder-stamp">LEARN<br/>TOGETHER</div></div><div className="about-copy"><div className="eyebrow dark">A NOTE FROM THE FOUNDER</div><h2>Making learning<br/><em>a little easier.</em></h2><h3>Tasweef Ahmed Laskar</h3><span className="role">FOUNDER, CAMPUS CONNECT</span><p>I am the founder of Campus Connect, an educational platform created to help FYUGP students of Assam University and its affiliated colleges. My aim is to provide previous-year question papers, syllabuses and useful academic resources in one place, making students' academic preparation easier and more accessible.</p><p className="signature">With best wishes,<br/><b>Tasweef Ahmed Laskar</b></p></div></section>

    <section className="contact" id="contact"><div><div className="eyebrow">WE'RE HERE TO HELP</div><h2>Let's stay<br/><em>connected.</em></h2><p>Have a question, suggestion or resource to share? Get in touch.</p></div><div className="contact-links"><a href="tel:6901974682"><span><Phone/></span><small>CALL / WHATSAPP</small><b>6901974682</b><ArrowUpRight/></a><a href="mailto:campusconnect64@gmail.com"><span><Mail/></span><small>EMAIL US</small><b>campusconnect64@gmail.com</b><ArrowUpRight/></a></div></section>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-icon"><GraduationCap size={22}/></span><span>CAMPUS <b>CONNECT</b><small>YOUR ACADEMIC RESOURCE HUB</small></span></a><p>Made for students. Built for learning.</p><span>© 2026 Campus Connect · Assam University</span></footer>
  </main>;
}
