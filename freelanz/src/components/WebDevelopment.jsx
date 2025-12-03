import React, { useState, useEffect } from 'react';

const WebDevelopment = () => {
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
      name: 'App Development',
      icon: 'https://nutz.in/assets/feather/smartphone.svg',
      tooltip: 'Custom mobile apps for Android and iOS',
      details: [
        'Our team comprises skilled developers well-versed in both Android and iOS platforms, delivering top-tier mobile solutions.',
        'We create apps that shine on every device with pixel-perfect designs and intuitive user interfaces.',
        'Leveraging the unique features of each platform, we ensure seamless, high-performance applications.',
        'We specialize in crafting custom solutions tailored to your specific needs, making your app stand out in a crowded digital landscape.',
        'For efficiency and cost-effectiveness, we provide cross-platform development, ensuring compatibility across Android and iOS without quality compromise.',
        'We offer ongoing support, regular updates, and performance optimization to keep your app competitive.',
        'Our team conducts rigorous testing to ensure bug-free, reliable applications that delight users.',
      ],
      tools: 'Flutter, React Native, Swift, Kotlin, Xamarin, Ionic, Android Studio',
    },
    {
      name: 'Web Development',
      icon: 'https://nutz.in/assets/feather/code.svg',
      tooltip: 'Responsive and scalable web solutions',
      details: [
        'We specialize in turning concepts into cutting-edge digital solutions that drive business growth and user engagement.',
        'Our responsive design approach ensures your website looks stunning and functions flawlessly across all devices.',
        'We optimize websites for search engines with advanced SEO techniques, boosting your online visibility.',
        'Implementing industry-best practices like SSL certificates and secure coding, we protect your site and user data.',
        'Our scalable architectures grow with your business, supporting increased traffic and functionality.',
        'We integrate advanced analytics and tracking tools to provide actionable insights into user behavior.',
        'Our team designs visually appealing, user-friendly interfaces that enhance customer experience and retention.',
      ],
      tools: 'React, Next.js, Three.js, Node.js, MYSQL, MongoDB, Core PHP, CodeIgniter, Laravel, Vue.js, Angular, WordPress',
    },
    {
      name: 'DevOps',
      icon: 'https://nutz.in/assets/feather/server.svg',
      tooltip: 'Streamlined infrastructure and CI/CD',
      details: [
        'Boost your development cycle with CI/CD pipelines that automate building, testing, and deployment processes.',
        'Our DevOps experts streamline infrastructure management, making it scalable, replicable, and easy to maintain.',
        'We design solutions that scale seamlessly to meet growing demands while retaining flexibility for future changes.',
        'Implementing robust security practices, we protect your applications and infrastructure from potential threats.',
        'Real-time monitoring and alerting keep your systems running smoothly with minimal downtime.',
        'We optimize resource utilization to reduce operational costs while maintaining peak performance.',
        'Our team provides disaster recovery planning and implementation to ensure business continuity.',
      ],
      tools: 'Git, Jenkins, Docker, Kubernetes, Prometheus, Grafana, Terraform, SonarQube, Ansible, AWS DevOps, Azure DevOps, Google Cloud Build',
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
          Web Development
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
          We provide rich and interactive experiences through our advanced standards, delivering innovative, high-impact solutions that empower your digital presence and drive success in a competitive online world.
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

export default WebDevelopment;