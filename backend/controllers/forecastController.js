const Forecast = require('../models/Forecast');
const Material = require('../models/Material');

// @desc    Get all forecasts
// @route   GET /api/forecasts
// @access  Private
const getForecasts = async (req, res) => {
  try {
    const forecasts = await Forecast.find({ user: req.user.id })
      .populate('materials.material')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: forecasts.length,
      data: forecasts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single forecast
// @route   GET /api/forecasts/:id
// @access  Private
const getForecast = async (req, res) => {
  try {
    const forecast = await Forecast.findById(req.params.id)
      .populate('materials.material')
      .populate('user', 'username email fullName');

    if (!forecast) {
      return res.status(404).json({
        success: false,
        message: 'Forecast not found',
      });
    }

    // Make sure user owns the forecast
    if (forecast.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this forecast',
      });
    }

    res.status(200).json({
      success: true,
      data: forecast,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create new forecast
// @route   POST /api/forecasts
// @access  Private
const createForecast = async (req, res) => {
  try {
    req.body.user = req.user.id;

    // Calculate material costs and totals
    let subtotal = 0;
    const materials = [];

    if (req.body.materials && req.body.materials.length > 0) {
      for (const mat of req.body.materials) {
        const material = await Material.findById(mat.material);
        if (material) {
          const totalCost = mat.quantity * material.unitCost;
          subtotal += totalCost;
          materials.push({
            material: mat.material,
            quantity: mat.quantity,
            unit: material.unit,
            unitCost: material.unitCost,
            totalCost,
            confidence: mat.confidence || 90,
          });
        }
      }
    }

    const taxes = subtotal * (req.body.taxRate / 100);
    const totalCost = subtotal + taxes;

    const forecast = await Forecast.create({
      ...req.body,
      materials,
      subtotal,
      taxes,
      totalCost,
      status: 'Completed',
    });

    res.status(201).json({
      success: true,
      data: forecast,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update forecast
// @route   PUT /api/forecasts/:id
// @access  Private
const updateForecast = async (req, res) => {
  try {
    let forecast = await Forecast.findById(req.params.id);

    if (!forecast) {
      return res.status(404).json({
        success: false,
        message: 'Forecast not found',
      });
    }

    // Make sure user owns the forecast
    if (forecast.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this forecast',
      });
    }

    forecast = await Forecast.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: forecast,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete forecast
// @route   DELETE /api/forecasts/:id
// @access  Private
const deleteForecast = async (req, res) => {
  try {
    const forecast = await Forecast.findById(req.params.id);

    if (!forecast) {
      return res.status(404).json({
        success: false,
        message: 'Forecast not found',
      });
    }

    // Make sure user owns the forecast
    if (forecast.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this forecast',
      });
    }

    await forecast.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getForecasts,
  getForecast,
  createForecast,
  updateForecast,
  deleteForecast,
};

