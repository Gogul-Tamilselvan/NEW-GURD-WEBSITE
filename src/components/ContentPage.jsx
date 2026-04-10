import React from 'react';

const ContentPage = ({ title, imageSrc, children }) => {
  return (
    <div className="animate-fade-in" style={{ paddingBottom: '60px' }}>
      {imageSrc && (
        <div className="inner-page-hero" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url('${imageSrc}')`
        }}>
          <h1>{title}</h1>
        </div>
      )}
      <div className={`container inner-page-container ${imageSrc ? 'has-hero' : 'no-hero'}`}>
        <div className="gold-card-content">
          {!imageSrc && title && <h1 className="page-title">{title}</h1>}
          <div className="content-body">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentPage;
