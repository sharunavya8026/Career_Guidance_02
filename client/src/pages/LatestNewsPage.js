import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getNews } from '../services/api';

function LatestNewsPage() {
  const navigate = useNavigate();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getNews()
      .then((response) => setNews(response.data))
      .catch(() => setError('Unable to load educational news. Please try again later.'))
      .finally(() => setLoading(false));
  }, []);

  const resources = [
    { icon: '📚', title: 'Study Materials', description: 'Access notes, e-books, videos and other learning resources.', path: '/study' },
    { icon: '🎓', title: 'Scholarships', description: 'Explore scholarships and funding opportunities for students.' },
    { icon: '🏫', title: 'College Admissions', description: 'Find admission updates, deadlines and application guidance.' },
    { icon: '📝', title: 'Entrance Exams', description: 'Track entrance exam notifications, dates and preparation updates.' },
    { icon: '💼', title: 'Internships', description: 'Discover internships and practical learning opportunities.' },
    { icon: '📢', title: 'Government Schemes', description: 'Learn about education schemes and student support programmes.' },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#ffffff',
        padding: '40px',
      }}
    >
      {/* PAGE HEADER */}

      <div
        style={{
          marginBottom: '35px',
        }}
      >
        <h1
          style={{
            margin: 0,
            color: '#172554',
            fontSize: '36px',
            fontWeight: '700',
          }}
        >
          Latest Educational News
        </h1>

        <p
          style={{
            marginTop: '10px',
            color: '#64748b',
            fontSize: '17px',
          }}
        >
          Stay updated with examinations, scholarships,
          admissions and educational opportunities.
        </p>
      </div>

      {/* NEWS CARDS */}

      {loading && <p style={{ color: '#64748b' }}>Loading latest news...</p>}
      {error && <p style={{ color: '#dc2626' }}>{error}</p>}
      {!loading && !error && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '22px',
          }}
        >
          {news.map((item) => (
          <div
            key={item._id || item.id}
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              minHeight: '300px',
            }}
          >
            {/* CATEGORY */}

            <div
              style={{
                display: 'inline-block',
                alignSelf: 'flex-start',
                background: '#ede9fe',
                color: '#6d28d9',
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '700',
                marginBottom: '15px',
              }}
            >
              {item.category}
            </div>

            {/* TITLE */}

            <h2
              style={{
                color: '#172554',
                fontSize: '20px',
                lineHeight: '1.4',
                margin: '0 0 10px',
              }}
            >
              {item.title}
            </h2>

            {/* DATE */}

            <p
              style={{
                color: '#64748b',
                fontSize: '13px',
                margin: '0 0 12px',
              }}
            >
              📅 {item.date}
            </p>

            {/* DESCRIPTION */}

            <p
              style={{
                color: '#475569',
                fontSize: '15px',
                lineHeight: '1.6',
                margin: '0 0 15px',
              }}
            >
              {item.description}
            </p>

            {/* SOURCE */}

            <p
              style={{
                color: '#64748b',
                fontSize: '13px',
                marginTop: 'auto',
                marginBottom: '8px',
              }}
            >
              Source: <strong>{item.source}</strong>
            </p>

            {/* OFFICIAL WEBSITE */}

            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#7c3aed',
                fontWeight: '700',
                textDecoration: 'none',
                fontSize: '15px',
              }}
            >
              Read Official Update →
            </a>
          </div>
          ))}
        </div>
      )}

      {/* STUDENT RESOURCES */}

      <div
        style={{
          marginTop: '45px',
          padding: '30px',
          background: '#f8fafc',
          borderRadius: '18px',
          border: '1px solid #e2e8f0',
        }}
      >
        <h2
          style={{
            color: '#172554',
            margin: '0 0 22px',
          }}
        >
          Student Resources
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '18px',
          }}
        >
          {resources.map((resource) => (
            <div
              key={resource.title}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '20px',
                minHeight: '150px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>{resource.icon}</div>
              <h3 style={{ color: '#172554', margin: '0 0 8px', fontSize: '18px' }}>{resource.title}</h3>
              <p style={{ color: '#64748b', lineHeight: '1.5', margin: '0 0 16px', fontSize: '14px' }}>
                {resource.description}
              </p>
              {resource.path && (
                <button
                  type="button"
                  onClick={() => navigate(resource.path)}
                  style={{
                    marginTop: 'auto',
                    alignSelf: 'flex-start',
                    background: '#7c3aed',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 16px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Open Study Materials
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LatestNewsPage;