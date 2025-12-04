const Employee = require("../models/employee");

exports.create = async (req, res, next) => {
  try {
    const emp = await Employee.create(req.body);
    res.json({ success: true, data: emp });
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const list = await Employee.find();
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const emp = await Employee.findById(req.params.id);
    res.json({ success: true, data: emp });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.json({ success: true, data: emp });
  } catch (err) {
    next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Employee Deleted" });
  } catch (err) {
    next(err);
  }
};
