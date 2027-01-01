INSERT OR IGNORE INTO users (
    id,
    username,
    email,
    password_hash,
    created_at,
    updated_at
)
VALUES (
    '01a2cc34-4c08-7a01-8b2d-3e6f4a91c705',
    'admin',
    'admin@example.com',
    '6780cb7bc4740af991ddf1061dbb6e86:2b941b7cceacebb5ed529e1aa6e388f6a34334ded0588a4e613dbcc5c28abb1a',
    unixepoch(),
    unixepoch()
);

INSERT OR IGNORE INTO groups (id, name, description, created_at, updated_at)
VALUES (
    '01a2cc34-4c08-7a02-9c41-58d0e7b263af',
    'administrator',
    'Administrator access',
    unixepoch(),
    unixepoch()
);

INSERT OR IGNORE INTO permissions (id, name, created_at, updated_at)
VALUES
    ('01a2cc34-4c08-7a03-8f74-9c02a1d6e835', 'users.read', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a04-a291-73dce50f8b46', 'users.update', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a05-b61e-4d3a9072cf58', 'users.create', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a06-8d53-a7e19f2046bc', 'users.delete', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a07-9e08-62b4d1f739ac', 'groups.read', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a08-a7c2-1b5e903d64f8', 'groups.update', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a09-b4d6-8a13f02c795e', 'groups.create', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a0a-8c39-5e71b2d604af', 'groups.delete', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a0b-9a65-c04f8e3172db', 'permissions.read', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a0c-ae14-37c9b0586d2f', 'permissions.update', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a0d-b752-0d8c64f31a9e', 'permissions.create', unixepoch(), unixepoch()),
    ('01a2cc34-4c08-7a0e-8b46-f2a7195c03de', 'permissions.delete', unixepoch(), unixepoch());

INSERT OR IGNORE INTO user_groups (user_id, group_id)
SELECT users.id, groups.id
FROM users
JOIN groups ON groups.name = 'administrator'
WHERE users.username = 'admin';

INSERT OR IGNORE INTO group_permissions (group_id, permission_id)
SELECT groups.id, permissions.id
FROM groups
CROSS JOIN permissions
WHERE groups.name = 'administrator'
  AND permissions.name IN (
      'users.read',
      'users.update',
      'users.create',
      'users.delete',
      'groups.read',
      'groups.update',
      'groups.create',
      'groups.delete',
      'permissions.read',
      'permissions.update',
      'permissions.create',
      'permissions.delete'
  );