import React, { useState, useEffect } from 'react';

const DigitalMarketing = () => {
  const [expandedCard, setExpandedCard] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const toggleCard = (index) => {
    console.log('Toggling card:', index, 'Current expanded:', expandedCard);
    setExpandedCard(expandedCard === index ? null : index);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const services = [
    {
      name: 'Search Engine Optimization (SEO)',
      icon: 'https://nutz.in/assets/feather/search.svg',
      tooltip: 'Boost website visibility',
      details: [
        'We enhance your website’s visibility on search engines with advanced SEO strategies.',
        'Our team conducts in-depth keyword research to target high-intent search terms.',
        'We optimize on-page elements like meta tags, headings, and content for better rankings.',
        'Our off-page SEO builds high-quality backlinks to boost your site’s authority.',
        'We provide technical SEO to improve site speed, mobile-friendliness, and crawlability.',
        'Our monthly reports track performance metrics like organic traffic and keyword positions.',
        'We adapt strategies based on the latest search engine algorithm updates.',
      ],
      tools: 'Google Analytics, SEMrush, Ahrefs, Moz, Screaming Frog, Google Search Console',
    },
    {
      name: 'Social Media Marketing',
      icon: 'https://nutz.in/assets/feather/share-2.svg',
      tooltip: 'Engage audiences on social platforms',
      details: [
        'We create impactful social media campaigns to grow your brand’s online presence.',
        'Our team designs engaging content tailored to platforms like Instagram, Facebook, and LinkedIn.',
        'We manage ad campaigns to target specific demographics and maximize ROI.',
        'Our strategies increase follower engagement through interactive posts and stories.',
        'We analyze social media metrics to refine campaigns and boost performance.',
        'Our team schedules consistent posts to maintain an active and vibrant presence.',
        'We leverage influencer partnerships to amplify your brand’s reach.',
      ],
      tools: 'Hootsuite, Buffer, Canva, Sprout Social, Meta Business Suite, Later',
    },
    {
      name: 'Pay-Per-Click (PPC) Advertising',
      icon: 'https://nutz.in/assets/feather/dollar-sign.svg',
      tooltip: 'Drive traffic with targeted ads',
      details: [
        'We design PPC campaigns that deliver immediate traffic and measurable results.',
        'Our team optimizes ad copy and landing pages for higher click-through and conversion rates.',
        'We target precise audiences with data-driven keyword and demographic selections.',
        'Our budget management ensures maximum ROI with cost-effective bidding strategies.',
        'We provide A/B testing to identify the most effective ad variations.',
        'Our real-time monitoring adjusts campaigns to capitalize on trends and opportunities.',
        'We deliver detailed performance reports to track clicks, conversions, and cost metrics.',
      ],
      tools: 'Google Ads, Microsoft Advertising, AdEspresso, WordStream, SpyFu, Optmyzr',
    },
  ];

  const filteredServices = services.filter(
    (service) =>
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.tools.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section
      className="container section-mobileview"
      style={{
        paddingTop: '12rem',
        paddingBottom: '6rem',
        background: 'linear-gradient(135deg, #eef2f7 0%, #ffffff 100%)',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      <div
        className="flex justify-between items-center mb-6"
        style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1rem' }}
      >
        <h2
          className="text-center"
          style={{
            marginBottom: '4rem',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 800,
            color: '#1a2a3c',
            textShadow: '0 3px 6px rgba(0,0,0,0.15)',
            letterSpacing: '1px',
            paddingTop: '2rem',
          }}
        >
          Digital Marketing
        </h2>
      </div>
      <div
        className="content-wrapper"
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '3rem 1rem',
        }}
      >
        <div
          className="mb-6"
          style={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <input
            type="text"
            placeholder="Search services or tools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '0.75rem 1.5rem',
              width: '100%',
              maxWidth: '500px',
              borderRadius: '8px',
              border: '1px solid #ddd',
              background: '#fff',
              color: '#333',
              fontSize: '1rem',
              outline: 'none',
              transition: 'all 0.3s ease',
            }}
          />
        </div>
        <p
          className="text-center mb-5"
          style={{
            fontSize: 'clamp(1rem, 3vw, 1.25rem)',
            color: '#444',
            marginBottom: '3rem',
            lineHeight: '1.7',
            fontStyle: 'italic',
            maxWidth: '800px',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          We drive your brand’s success with strategic digital marketing solutions that boost visibility, engage audiences, and deliver measurable growth in a fast-evolving online ecosystem.
        </p>

        {isLoading ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '200px',
            }}
          >
            <div
              style={{
                border: '4px solid #f3f3f3',
                borderTop: '4px solid #3454f2',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                animation: 'spin 1s linear infinite',
              }}
            />
          </div>
        ) : (
          <div
            className="service-cards"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
              padding: '0 1rem',
              minHeight: '100%',
            }}
          >
            {filteredServices.length > 0 ? (
              filteredServices.map((service, index) => (
                <div
                  key={index}
                  className="service-card"
                  onClick={() => toggleCard(index)}
                  style={{
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
                    padding: '1.5rem',
                    transition: 'all 0.3s ease',
                    border: '1px solid #ddd',
                    cursor: 'pointer',
                    overflow: 'visible',
                  }}
                >
                  <div
                    className="service-header"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: expandedCard === index ? '1.5rem' : '0',
                      background: 'linear-gradient(to right, rgba(52,84,242,0.1), transparent)',
                      padding: '1rem',
                      borderRadius: '8px',
                      position: 'relative',
                    }}
                  >
                    <div style={{ position: 'relative' }}>
                      <img
                        src={service.icon}
                        alt={service.name}
                        loading="lazy"
                        style={{
                          width: '48px',
                          height: '48px',
                          marginRight: '1rem',
                          filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.15))',
                          transition: 'transform 0.3s ease',
                        }}
                      />
                      <div
                        className="tooltip"
                        style={{
                          visibility: 'hidden',
                          position: 'absolute',
                          top: '-40px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          background: '#333',
                          color: '#fff',
                          padding: '0.5rem 1rem',
                          borderRadius: '4px',
                          fontSize: '0.9rem',
                          whiteSpace: 'nowrap',
                          zIndex: 10,
                        }}
                      >
                        {service.tooltip}
                      </div>
                    </div>
                    <h3
                      style={{
                        fontSize: 'clamp(1.5rem, 4vw, 1.8rem)',
                        color: '#1a2a3c',
                        margin: 0,
                        fontWeight: 700,
                        letterSpacing: '0.5px',
                      }}
                    >
                      {service.name}
                    </h3>
                  </div>
                  <div
                    style={{
                      maxHeight: expandedCard === index ? '1000px' : '0',
                      overflow: 'hidden',
                      transition: 'max-height 0.3s ease',
                    }}
                  >
                    {expandedCard === index && (
                      <div>
                        <ul
                          style={{
                            listStyle: 'none',
                            padding: '0',
                            marginBottom: '1.5rem',
                            fontSize: 'clamp(1rem, 3vw, 1.1rem)',
                            color: '#555',
                            lineHeight: '1.8',
                          }}
                        >
                          {service.details.map((detail, idx) => (
                            <li
                              key={idx}
                              style={{
                                marginBottom: '0.8rem',
                                paddingLeft: '1.5rem',
                                position: 'relative',
                                transition: 'color 0.3s ease',
                              }}
                            >
                              <span
                                style={{
                                  position: 'absolute',
                                  left: '0',
                                  color: '#3454f2',
                                  fontSize: '1.2rem',
                                  fontWeight: 'bold',
                                }}
                              >
                                •
                              </span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                        <p
                          style={{
                            fontSize: 'clamp(1rem, 3vw, 1.1rem)',
                            color: '#333',
                            marginBottom: '1.5rem',
                            fontWeight: 600,
                            padding: '1rem 1.5rem',
                            background: 'rgba(52,84,242,0.05)',
                            borderRadius: '6px',
                            borderLeft: '4px solid #3454f2',
                          }}
                        >
                          Tools and Technologies: {service.tools}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p
                style={{
                  textAlign: 'center',
                  color: '#444',
                  fontSize: '1.2rem',
                }}
              >
                No services found.
              </p>
            )}
          </div>
        )}

        <div
          className="text-center"
          style={{ marginTop: '3rem' }}
        >
          <a
            href="#quote"
            className="btn btn-translucent-primary"
            style={{
              backgroundColor: '#3454f2',
              color: 'white',
              padding: '1.25rem 3rem',
              borderRadius: '10px',
              fontSize: 'clamp(1rem, 3vw, 1.2rem)',
              fontWeight: 600,
              transition: 'all 0.3s ease',
              textDecoration: 'none',
              display: 'inline-block',
              boxShadow: '0 6px 20px rgba(52,84,242,0.4)',
              letterSpacing: '1px',
            }}
          >
            Get a Quote Now
          </a>
        </div>
      </div>

      <style>
        {`
          @media (max-width: 991px) {
            .section-mobileview {
              padding-top: 10rem !important;
              padding-bottom: 4rem !important;
            }
            h2 {
              font-size: clamp(2rem, 5vw, 2.5rem) !important;
            }
            .content-wrapper {
              padding: 3rem 0 !important;
            }
            .service-cards {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 767px) {
            .section-mobileview {
              padding-top: 8rem !important;
              padding-bottom: 3rem !important;
            }
            h2 {
              font-size: clamp(1.8rem, 5vw, 2rem) !important;
            }
            h3 {
              font-size: clamp(1.4rem, 4vw, 1.5rem) !important;
            }
            .content-wrapper {
              padding: 2rem 0 !important;
            }
            .btn-translucent-primary {
              padding: 0.8rem 1.8rem !important;
              font-size: clamp(0.9rem, 3vw, 1rem) !important;
            }
            .service-cards {
              grid-template-columns: 1fr !important;
              gap: 1.5rem;
            }
          }

          @media (max-width: 576px) {
            .section-mobileview {
              padding-top: 6rem !important;
            }
            h2 {
              font-size: clamp(1.6rem, 5vw, 1.8rem) !important;
            }
            .service-card {
              padding: 1.2rem !important;
            }
            .service-header img {
              width: 40px !important;
              height: 40px !important;
            }
          }

          .btn-translucent-primary:hover {
            background-color: #2a47c8;
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(52,84,242,0.5);
          }

          .service-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          }

          .service-card:hover .service-header img {
            transform: scale(1.1);
          }

          .service-header:hover .tooltip {
            visibility: visible;
          }

          li:hover {
            color: #3454f2;
          }

          .service-card {
            transition: all 0.3s ease;
          }

          .service-card:active {
            transform: scale(0.98);
          }

          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </section>
  );
};

export default DigitalMarketing;