import React, { useState, useMemo, useEffect } from 'react';
import { MapPin, BookOpen, Mail, Home } from 'lucide-react';
import api from '../services/api';
import { categories } from '../data/CollegeData';
import '../styles/GovtColleges.css';

function CollegesPage() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All Colleges');
  const [colleges, setColleges] = useState([]);
  const [page, setPage] = useState(1);
  const pageSize = 8;

  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const response = await api.get('/colleges');
        setColleges(response.data);
      } catch (error) {
        console.error('Failed to load colleges:', error);
      }
    };

    fetchColleges();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = colleges;
    if (filter !== 'All Colleges') {
      list = list.filter(c => c.category === filter);
    }
    if (q) {
      list = list.filter(c => c.name.toLowerCase().includes(q) || c.courses.join(' ').toLowerCase().includes(q));
    }
    return list;
  }, [query, filter, colleges]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="govt-colleges-page">
      <header className="govt-header">
        <h1>Government Colleges in Chennai</h1>
        <p className="subtitle">Explore government-run colleges across Chennai. Filter by stream, search by name, and discover courses and facilities.</p>

        <div className="controls">
          <div className="search">
            <input
              placeholder="Search colleges by name or course..."
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            />
          </div>

          <div className="filter">
            <select value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }}>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main className="govt-grid">
        {visible.map((college) => (
          <article key={college.id} className="college-card">
            <div className="card-header">
              <div className="card-icon"><Home size={28} strokeWidth={1.5} /></div>
              <h3 className="college-name">{college.name}</h3>
            </div>

            <div className="college-body">
              <p className="college-address"><MapPin size={16} /> {college.address}</p>
              <p className="college-courses"><BookOpen size={16} /> <strong>Courses:</strong> {college.courses.join(', ')}</p>
              <p className="college-facilities"><strong>Facilities:</strong> {college.facilities.join(', ')}</p>
            </div>

            <div className="card-footer">
              <a className="college-email" href={`mailto:${college.email}`}><Mail size={16} /> {college.email}</a>
            </div>
          </article>
        ))}
      </main>

      <footer className="govt-pagination">
        <div className="pagination-info">Showing {filtered.length === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} colleges</div>
        <div className="pagination-controls">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Previous</button>
          <span className="page-indicator">{page} / {totalPages}</span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
        </div>
      </footer>
    </div>
  );
}

export default CollegesPage;
