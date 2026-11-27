import { Router } from 'express';
import { Salary } from '../models/Salary.js';

/**
 * Creates the routes for /api/salaries.
 * Each salary is { id, date, amount }.
 *
 * @param {import('../repositories/Ledger.js').Ledger} ledger - Ledger that stores salaries.
 * @returns {Router}
 */
export function salaryRoutes(ledger) {
  const router = Router();

  // TODO: Respond with all salaries (200).
  router.get('/', (req, res) => {
    res.json(ledger.findAll());
  });

  // TODO: Respond with the salary with the given id (200), or 404 if not found.
  router.get('/:id', (req, res) => {
    const Salary = ledger.findById(req.params.id);
    if (!Salary) {
      return res.status(404).json({ error: 'Salary not found' });
    }
    res.json(Salary);
  });

  // TODO: Build a Salary from the request body, add it to the ledger,
  //       and respond with the saved salary (201).
  router.post('/', (req, res) => {
    const Salary = ledger.add(toSalary(req.body));
    res.status(201).json(Salary);
  });

  // TODO: Build a Salary from the request body, update the salary with
  //       the given id, and respond with it (200), or 404 if not found.
  router.put('/:id', (req, res) => {
    const Salary = ledger.update(req.params.id, toSalary(req.body));
    if (!Salary) {
      return res.status(404).json({ error: 'Salary not found' });
    }
    res.json(Salary);
  });

  // TODO: Delete the salary with the given id and respond with 204,
  //       or 404 if not found.
  router.delete('/:id', (req, res) => {
    if (!ledger.delete(req.params.id)) {
      return res.status(404).json({ error: 'Salary not found' });
    }
    res.status(204).end();
  });

  return router;
}
/**
 * Builds an Salary from a request body.
 *
 * @param {object} body
 * @returns {Salary}
 */
function toSalary(body = {}) {
  return new Salary({
    amount: Number(body.amount),
    date: body.date,
  });
}
