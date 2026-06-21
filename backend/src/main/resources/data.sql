-- Seed roles and categories for H2 in-memory DB
MERGE INTO roles(name) KEY(name) VALUES ('ROLE_USER');
MERGE INTO roles(name) KEY(name) VALUES ('ROLE_ADMIN');

MERGE INTO categories(name, description) KEY(name) VALUES ('Sedan', 'Comfortable sedans for city and highway travel');
MERGE INTO categories(name, description) KEY(name) VALUES ('SUV', 'Spacious SUVs for family trips and off-road adventures');
MERGE INTO categories(name, description) KEY(name) VALUES ('Hatchback', 'Compact and fuel-efficient city cars');
MERGE INTO categories(name, description) KEY(name) VALUES ('Luxury', 'Premium luxury vehicles for special occasions');
MERGE INTO categories(name, description) KEY(name) VALUES ('Electric', 'Eco-friendly electric vehicles');
MERGE INTO categories(name, description) KEY(name) VALUES ('Van', 'Spacious vans for group travel or cargo');
