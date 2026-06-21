-- ============================================================
--  Vehicle Rental Management System — PostgreSQL Schema
--  3NF Normalized | With sample data
-- ============================================================

-- ─────────────────────────────────────────
--  ROLES
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS roles (
    id   BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

-- ─────────────────────────────────────────
--  USERS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id         BIGSERIAL PRIMARY KEY,
    name       VARCHAR(100)        NOT NULL,
    email      VARCHAR(150) UNIQUE NOT NULL,
    password   VARCHAR(255)        NOT NULL,
    phone      VARCHAR(20),
    address    TEXT,
    role_id    BIGINT              NOT NULL REFERENCES roles(id),
    created_at TIMESTAMP           DEFAULT CURRENT_TIMESTAMP
);

-- ─────────────────────────────────────────
--  CATEGORIES
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS categories (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(100) UNIQUE NOT NULL,
    description TEXT
);

-- ─────────────────────────────────────────
--  VEHICLES
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS vehicles (
    id              BIGSERIAL PRIMARY KEY,
    make            VARCHAR(100)   NOT NULL,
    model           VARCHAR(100)   NOT NULL,
    year            INTEGER        NOT NULL CHECK (year >= 2000 AND year <= 2030),
    license_plate   VARCHAR(20)    UNIQUE NOT NULL,
    category_id     BIGINT         NOT NULL REFERENCES categories(id),
    price_per_day   NUMERIC(10,2)  NOT NULL CHECK (price_per_day > 0),
    status          VARCHAR(20)    NOT NULL DEFAULT 'AVAILABLE'
                                   CHECK (status IN ('AVAILABLE','RENTED','MAINTENANCE')),
    image_url       TEXT,
    description     TEXT,
    seats           INTEGER        CHECK (seats > 0),
    transmission    VARCHAR(20)    CHECK (transmission IN ('AUTOMATIC','MANUAL')),
    fuel_type       VARCHAR(20)    CHECK (fuel_type IN ('PETROL','DIESEL','ELECTRIC','HYBRID'))
);

-- ─────────────────────────────────────────
--  BOOKINGS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bookings (
    id               BIGSERIAL PRIMARY KEY,
    user_id          BIGINT         NOT NULL REFERENCES users(id),
    vehicle_id       BIGINT         NOT NULL REFERENCES vehicles(id),
    pickup_date      DATE           NOT NULL,
    return_date      DATE           NOT NULL,
    total_cost       NUMERIC(10,2)  NOT NULL CHECK (total_cost >= 0),
    status           VARCHAR(20)    NOT NULL DEFAULT 'PENDING'
                                    CHECK (status IN ('PENDING','CONFIRMED','CANCELLED','COMPLETED')),
    pickup_location  VARCHAR(255),
    notes            TEXT,
    created_at       TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_dates CHECK (return_date > pickup_date)
);

-- Index to speed up overlap checks
CREATE INDEX IF NOT EXISTS idx_bookings_vehicle_dates
    ON bookings (vehicle_id, pickup_date, return_date);

CREATE INDEX IF NOT EXISTS idx_bookings_user
    ON bookings (user_id);

-- ─────────────────────────────────────────
--  PAYMENTS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS payments (
    id              BIGSERIAL PRIMARY KEY,
    booking_id      BIGINT         UNIQUE NOT NULL REFERENCES bookings(id),
    amount          NUMERIC(10,2)  NOT NULL CHECK (amount >= 0),
    payment_method  VARCHAR(30)    CHECK (payment_method IN ('CREDIT_CARD','DEBIT_CARD','UPI','NET_BANKING')),
    status          VARCHAR(20)    NOT NULL DEFAULT 'PENDING'
                                   CHECK (status IN ('PENDING','PAID','FAILED')),
    transaction_id  VARCHAR(100),
    paid_at         TIMESTAMP,
    card_last_four  VARCHAR(4)
);

-- ============================================================
--  SAMPLE DATA
-- ============================================================

-- Roles
INSERT INTO roles (name) VALUES ('ROLE_USER'), ('ROLE_ADMIN')
ON CONFLICT (name) DO NOTHING;

-- Admin user (password: Admin@123)
-- BCrypt hash for "Admin@123"
INSERT INTO users (name, email, password, phone, address, role_id)
VALUES (
    'System Admin',
    'admin@driveease.com',
    '$2a$12$vZeQb7xAelgqkMFJPXKfIuM9kHuRLz3eiRBYHqL3T/5DdOjV.dB0.',
    '+91-9000000001',
    '123 Admin Street, Tech City',
    (SELECT id FROM roles WHERE name = 'ROLE_ADMIN')
) ON CONFLICT (email) DO NOTHING;

-- Sample user (password: User@123)
-- BCrypt hash for "User@123"
INSERT INTO users (name, email, password, phone, address, role_id)
VALUES (
    'Rahul Sharma',
    'rahul@example.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMUMH7R/EIH5RxZdW8Wt5X/A1e',
    '+91-9876543210',
    '456 Main Road, Bangalore',
    (SELECT id FROM roles WHERE name = 'ROLE_USER')
) ON CONFLICT (email) DO NOTHING;

INSERT INTO users (name, email, password, phone, address, role_id)
VALUES (
    'Priya Patel',
    'priya@example.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMUMH7R/EIH5RxZdW8Wt5X/A1e',
    '+91-9123456789',
    '789 Park Avenue, Mumbai',
    (SELECT id FROM roles WHERE name = 'ROLE_USER')
) ON CONFLICT (email) DO NOTHING;

-- Categories
INSERT INTO categories (name, description) VALUES
    ('Sedan',    'Comfortable sedans for city and highway travel'),
    ('SUV',      'Spacious SUVs for family trips and off-road adventures'),
    ('Hatchback','Compact and fuel-efficient city cars'),
    ('Luxury',   'Premium luxury vehicles for special occasions'),
    ('Electric', 'Eco-friendly electric vehicles'),
    ('Van',      'Spacious vans for group travel or cargo')
ON CONFLICT (name) DO NOTHING;

-- Vehicles
INSERT INTO vehicles (make, model, year, license_plate, category_id, price_per_day, status, image_url, description, seats, transmission, fuel_type)
VALUES
    ('Toyota',  'Camry',      2023, 'KA01AB1234', (SELECT id FROM categories WHERE name='Sedan'),    2500.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800', 'Elegant mid-size sedan with premium features and exceptional fuel efficiency.', 5, 'AUTOMATIC', 'PETROL'),
    ('Honda',   'City',       2022, 'MH02CD5678', (SELECT id FROM categories WHERE name='Sedan'),    1800.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800', 'Popular compact sedan with advanced safety features and spacious cabin.', 5, 'AUTOMATIC', 'PETROL'),
    ('Hyundai', 'Creta',      2023, 'DL03EF9012', (SELECT id FROM categories WHERE name='SUV'),      3200.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800', 'Stylish compact SUV with panoramic sunroof and connected car features.', 5, 'AUTOMATIC', 'DIESEL'),
    ('Mahindra','Scorpio N',  2023, 'TN04GH3456', (SELECT id FROM categories WHERE name='SUV'),      3800.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800', 'Rugged body-on-frame SUV with powerful diesel engine, perfect for adventures.', 7, 'MANUAL',    'DIESEL'),
    ('Maruti',  'Swift',      2022, 'GJ05IJ7890', (SELECT id FROM categories WHERE name='Hatchback'),1200.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800', 'India''s favourite hatchback — agile, fuel-efficient and feature-packed.', 5, 'MANUAL',    'PETROL'),
    ('BMW',     '5 Series',   2023, 'HR06KL2345', (SELECT id FROM categories WHERE name='Luxury'),   8500.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800', 'Iconic luxury sedan with M Sport package, Harman Kardon audio and driver assistance.', 5, 'AUTOMATIC', 'PETROL'),
    ('Mercedes','GLS 450',    2023, 'UP07MN6789', (SELECT id FROM categories WHERE name='Luxury'),  12000.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800', 'The pinnacle of luxury SUVs with 7-seat capacity and air suspension.', 7, 'AUTOMATIC', 'PETROL'),
    ('Tata',    'Nexon EV',   2023, 'WB08OP0123', (SELECT id FROM categories WHERE name='Electric'), 2200.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800', 'Award-winning electric SUV with 437km range and fast-charging capability.', 5, 'AUTOMATIC', 'ELECTRIC'),
    ('Hyundai', 'Kona Electric',2022,'RJ09QR4567',(SELECT id FROM categories WHERE name='Electric'), 2800.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1620297397048-c8e7bbf74d6f?w=800', 'Long-range electric crossover with 452km ARAI-certified range.', 5, 'AUTOMATIC', 'ELECTRIC'),
    ('Toyota',  'Innova Crysta',2022,'AP10ST8901',(SELECT id FROM categories WHERE name='Van'),      3500.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800', 'India''s most trusted MPV with class-leading ride quality and 8-seat comfort.', 8, 'AUTOMATIC', 'DIESEL'),
    ('Kia',     'Seltos',     2023, 'PB11UV2345', (SELECT id FROM categories WHERE name='SUV'),      3000.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1617469767068-e84e23ab0d48?w=800', 'Feature-rich SUV with 10.25" touchscreen, BOSE audio and Level 1 ADAS.', 5, 'AUTOMATIC', 'PETROL'),
    ('Maruti',  'Baleno',     2023, 'CG12WX6789', (SELECT id FROM categories WHERE name='Hatchback'),1400.00, 'AVAILABLE', 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800', 'Premium hatchback with HUD display, 360-degree camera and wireless charger.', 5, 'AUTOMATIC', 'PETROL')
ON CONFLICT (license_plate) DO NOTHING;

-- Sample bookings and payments
DO $$
DECLARE
    v_user_id  BIGINT;
    v_vehicle_id BIGINT;
    v_booking_id BIGINT;
BEGIN
    SELECT id INTO v_user_id FROM users WHERE email = 'rahul@example.com';
    SELECT id INTO v_vehicle_id FROM vehicles WHERE license_plate = 'KA01AB1234';

    IF v_user_id IS NOT NULL AND v_vehicle_id IS NOT NULL THEN
        INSERT INTO bookings (user_id, vehicle_id, pickup_date, return_date, total_cost, status, pickup_location, created_at)
        VALUES (v_user_id, v_vehicle_id, CURRENT_DATE - 10, CURRENT_DATE - 7, 7500.00, 'COMPLETED', 'Bangalore Airport', CURRENT_TIMESTAMP - INTERVAL '12 days')
        RETURNING id INTO v_booking_id;

        INSERT INTO payments (booking_id, amount, payment_method, status, transaction_id, paid_at)
        VALUES (v_booking_id, 7500.00, 'CREDIT_CARD', 'PAID', 'TXN' || EXTRACT(EPOCH FROM NOW())::BIGINT, CURRENT_TIMESTAMP - INTERVAL '12 days');
    END IF;
END $$;
