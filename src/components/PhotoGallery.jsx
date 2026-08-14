import React, { useState } from 'react';
import { Eye, Layout, Flower2, Heart, BookOpen, Gift, FolderOpen } from 'lucide-react';
import LightboxModal from './LightboxModal';

export default function PhotoGallery({ activeCategory, setActiveCategory }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);

  const categories = [
    { id: 'all', name: 'الكل (All)', icon: Layout },
    { id: 'bouquets', name: 'بوكيهات (Bouquets)', icon: Flower2 },
    { id: 'shabka_trays', name: 'صواني شبكة وخطوبة (Shabka)', icon: Heart },
    { id: 'katb_ktab', name: 'كتب كتاب (Katb Ktab)', icon: BookOpen },
    { id: 'gift_boxes', name: 'بوكسات هدايا (Gift Boxes)', icon: Gift }
  ];

  // Exact 9 images mapped from user's photos subfolders
  const photoList = [
    // --- بوكيهات ---
    {
      id: 1,
      category: 'bouquets',
      categoryName: 'بوكيهات',
      title: 'بوكيه ورد أنيق - 1',
      src: encodeURI('/photos/بوكيهات/WhatsApp Image 2026-08-15 at 2.24.01 AM (1).jpeg')
    },
    {
      id: 2,
      category: 'bouquets',
      categoryName: 'بوكيهات',
      title: 'بوكيه ورد فاخر - 2',
      src: encodeURI('/photos/بوكيهات/WhatsApp Image 2026-08-15 at 2.24.02 AM.jpeg')
    },
    {
      id: 3,
      category: 'bouquets',
      categoryName: 'بوكيهات',
      title: 'بوكيه ورد راقي - 3',
      src: encodeURI('/photos/بوكيهات/WhatsApp Image 2026-08-15 at 2.25.04 AM (1).jpeg')
    },
    {
      id: 4,
      category: 'bouquets',
      categoryName: 'بوكيهات',
      title: 'بوكيه ورد وردي - 4',
      src: encodeURI('/photos/بوكيهات/WhatsApp Image 2026-08-15 at 2.25.04 AM.jpeg')
    },
    {
      id: 5,
      category: 'bouquets',
      categoryName: 'بوكيهات',
      title: 'بوكيه ورد مميز - 5',
      src: encodeURI('/photos/بوكيهات/WhatsApp Image 2026-08-15 at 2.25.05 AM.jpeg')
    },

    // --- صواني شبكة وخطوبة ---
    {
      id: 6,
      category: 'shabka_trays',
      categoryName: 'صواني شبكة وخطوبة',
      title: 'صينية شبكة وخطوبة فخمة',
      src: encodeURI('/photos/صواني شبكة وخطوبة/WhatsApp Image 2026-08-15 at 2.24.01 AM.jpeg')
    },

    // --- كتب كتاب ---
    {
      id: 7,
      category: 'katb_ktab',
      categoryName: 'كتب كتاب',
      title: 'تنسيق كتب كتاب أنيق - 1',
      src: encodeURI('/photos/كتب كتاب/WhatsApp Image 2026-08-15 at 2.24.01 AM (2).jpeg')
    },
    {
      id: 8,
      category: 'katb_ktab',
      categoryName: 'كتب كتاب',
      title: 'تنسيق كتب كتاب مميز - 2',
      src: encodeURI('/photos/كتب كتاب/WhatsApp Image 2026-08-15 at 2.24.01 AM (3).jpeg')
    },
    {
      id: 9,
      category: 'katb_ktab',
      categoryName: 'كتب كتاب',
      title: 'تنسيق كتب كتاب راقي - 3',
      src: encodeURI('/photos/كتب كتاب/WhatsApp Image 2026-08-15 at 2.24.01 AM (4).jpeg')
    }
  ];

  const filteredPhotos = photoList.filter(photo => {
    return activeCategory === 'all' || photo.category === activeCategory;
  });

  const openLightbox = (index) => {
    setSelectedPhotoIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" style={{ padding: '1.5rem 0 5rem 0' }}>
      <div className="container">
        {/* Category Tabs */}
        <div style={{
          display: 'flex',
          justify: 'center',
          gap: '0.8rem',
          marginBottom: '3rem',
          flexWrap: 'wrap'
        }}>
          {categories.map(cat => {
            const IconComp = cat.icon;
            const count = cat.id === 'all' 
              ? photoList.length 
              : photoList.filter(p => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  background: activeCategory === cat.id ? 'linear-gradient(135deg, #f472b6, #ec4899)' : '#ffffff',
                  color: activeCategory === cat.id ? '#ffffff' : 'var(--text-main)',
                  border: activeCategory === cat.id ? 'none' : '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-full)',
                  padding: '0.75rem 1.6rem',
                  fontSize: '0.95rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  boxShadow: activeCategory === cat.id ? '0 8px 25px rgba(244, 114, 182, 0.4)' : '0 4px 15px rgba(0,0,0,0.03)',
                  transition: 'all 0.25s ease'
                }}
              >
                <IconComp size={18} />
                <span>{cat.name}</span>
                <span style={{
                  background: activeCategory === cat.id ? 'rgba(255, 255, 255, 0.25)' : 'rgba(244, 114, 182, 0.15)',
                  color: activeCategory === cat.id ? '#ffffff' : '#be185d',
                  borderRadius: '99px',
                  padding: '2px 8px',
                  fontSize: '0.8rem',
                  fontWeight: '800'
                }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Empty State for category with 0 photos */}
        {filteredPhotos.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 1rem',
            background: '#ffffff',
            border: '2px dashed var(--border-pink)',
            borderRadius: 'var(--radius-lg)',
            maxWidth: '500px',
            margin: '0 auto',
            boxShadow: 'var(--shadow-card)'
          }}>
            <FolderOpen size={48} style={{ color: '#f472b6', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              لا توجد صور حالياً في هذا القسم
            </h3>
            <p style={{ color: 'var(--text-body)', fontSize: '0.95rem' }}>
              قم بإضافة صورك داخل مجلد <code style={{ color: '#be185d', background: '#fce7f3', padding: '2px 6px', borderRadius: '4px' }}>photos/بوكسات هدايا</code> وسوف تظهر هنا تلقائياً!
            </p>
          </div>
        ) : (
          /* Photos Grid */
          <div className="gallery-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(285px, 1fr))',
            gap: '2rem'
          }}>
            {filteredPhotos.map((photo, index) => (
              <div 
                key={photo.id} 
                className="gallery-card"
                onClick={() => openLightbox(index)}
                style={{
                  background: '#ffffff',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: 'var(--shadow-card)'
                }}
              >
                <div className="gallery-card-image-wrapper" style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
                  <img 
                    src={photo.src} 
                    alt={photo.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                  />
                  <span style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(255, 255, 255, 0.92)',
                    border: '1px solid var(--border-pink)',
                    color: '#be185d',
                    fontSize: '0.8rem',
                    fontWeight: '800',
                    padding: '4px 14px',
                    borderRadius: '99px',
                    boxShadow: '0 4px 15px rgba(244, 114, 182, 0.2)',
                    backdropFilter: 'blur(6px)'
                  }}>
                    {photo.categoryName}
                  </span>
                </div>

                <div className="gallery-card-info" style={{ padding: '1.25rem', textAlign: 'right', background: '#ffffff' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                    {photo.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.4rem', color: '#db2777', fontSize: '0.85rem', fontWeight: 700 }}>
                    <Eye size={14} /> تكبير الصورة
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <LightboxModal 
        isOpen={lightboxOpen}
        photos={filteredPhotos}
        currentIndex={selectedPhotoIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setSelectedPhotoIndex((prev) => (prev > 0 ? prev - 1 : filteredPhotos.length - 1))}
        onNext={() => setSelectedPhotoIndex((prev) => (prev < filteredPhotos.length - 1 ? prev + 1 : 0))}
      />
    </section>
  );
}
