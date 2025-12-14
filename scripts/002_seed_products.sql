-- Insert souvenir products
INSERT INTO products (name, description, price, image_url, category) VALUES
  ('T-Shirt Ka''n Déer - Noir', 'T-shirt premium avec logo Ka''n Déer et carte d''Afrique, disponible en noir', 29.99, '/images/whatsapp-20image-202025-12-07-20at-2015.jpeg', 'clothing'),
  ('T-Shirt Ka''n Déer - Blanc', 'T-shirt premium avec logo Ka''n Déer et carte d''Afrique, disponible en blanc', 29.99, '/images/whatsapp-20image-202025-12-07-20at-2015.jpeg', 'clothing'),
  ('Mug Ka''n Déer - Noir', 'Mug céramique premium avec logo Ka''n Déer, finition mate noire', 15.99, '/images/whatsapp-20image-202025-12-07-20at-2015.jpeg', 'accessories'),
  ('Mug Ka''n Déer - Blanc', 'Mug céramique premium avec logo Ka''n Déer, finition blanche classique', 15.99, '/images/whatsapp-20image-202025-12-07-20at-2015.jpeg', 'accessories'),
  ('Sac à Dos Ka''n Déer', 'Sac à dos avec cordon, logo Ka''n Déer brodé, design élégant noir et or', 24.99, '/images/whatsapp-20image-202025-12-07-20at-2015.jpeg', 'accessories')
ON CONFLICT DO NOTHING;
