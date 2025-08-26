const db = require('../db/database');

function insertPassport(data, callback) {
  const {
    id, name, birth_date, birth_place,
    nationality, sex, address, photo, issue_date
  } = data;

  db.run(`
    INSERT INTO passports (id, name, birth_date, birth_place, nationality, sex, address, photo, issue_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, name, birth_date, birth_place, nationality, sex, address, photo, issue_date],
    callback
  );
}

module.exports = { insertPassport };
