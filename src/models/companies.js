const { db } = require('../config/postgres');

const normalizeCode = (value) => String(value || '').trim().toUpperCase();

async function resolveByCode(code) {
  const normalizedCode = normalizeCode(code);
  if (!normalizedCode) return { company: null, branches: [] };

  const companyResult = await db.query(
    `select id, name, code, logo_url, primary_color, currency
       from companies
      where upper(code) = $1
        and coalesce(status, 'active') = 'active'
      limit 1`,
    [normalizedCode],
  );

  const company = companyResult.rows[0] || null;
  if (!company) return { company: null, branches: [] };

  const branchesResult = await db.query(
    `select id, name, address
       from branches
      where company_id = $1
        and coalesce(is_active, true) = true
      order by name asc`,
    [company.id],
  );

  return { company, branches: branchesResult.rows };
}

module.exports = { normalizeCode, resolveByCode };
