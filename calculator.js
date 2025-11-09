class TravelBudgetCalculator {
    constructor() {
        this.destinations = {
            "goa": {
                dailyBudget: 6000,
                accommodation: {
                    budget: 3000,
                    midRange: 6000,
                    luxury: 12000
                },
                food: {
                    budget: 1000,
                    midRange: 2000,
                    luxury: 4000
                },
                activities: {
                    budget: 1000,
                    midRange: 2000,
                    luxury: 4000
                },
                transport: {
                    local: 500,
                    airport: 2000
                }
            },
            "jaipur": {
                dailyBudget: 5000,
                accommodation: {
                    budget: 2500,
                    midRange: 5000,
                    luxury: 10000
                },
                food: {
                    budget: 800,
                    midRange: 1500,
                    luxury: 3000
                },
                activities: {
                    budget: 1000,
                    midRange: 2000,
                    luxury: 3500
                },
                transport: {
                    local: 400,
                    airport: 1500
                }
            },
            "kerala": {
                dailyBudget: 7000,
                accommodation: {
                    budget: 3000,
                    midRange: 7000,
                    luxury: 14000
                },
                food: {
                    budget: 1000,
                    midRange: 2000,
                    luxury: 4000
                },
                activities: {
                    budget: 1500,
                    midRange: 3000,
                    luxury: 5000
                },
                transport: {
                    local: 600,
                    airport: 2500
                }
            },
            "leh": {
                dailyBudget: 7000,
                accommodation: {
                    budget: 2500,
                    midRange: 5000,
                    luxury: 10000
                },
                food: {
                    budget: 1000,
                    midRange: 2000,
                    luxury: 4000
                },
                activities: {
                    budget: 2000,
                    midRange: 3500,
                    luxury: 6000
                },
                transport: {
                    local: 800,
                    airport: 3000
                }
            },
            "varanasi": {
                dailyBudget: 4000,
                accommodation: {
                    budget: 2000,
                    midRange: 4000,
                    luxury: 8000
                },
                food: {
                    budget: 800,
                    midRange: 1500,
                    luxury: 3000
                },
                activities: {
                    budget: 800,
                    midRange: 1500,
                    luxury: 3000
                },
                transport: {
                    local: 300,
                    airport: 1200
                }
            },
            "andaman": {
                dailyBudget: 8000,
                accommodation: {
                    budget: 3500,
                    midRange: 7000,
                    luxury: 14000
                },
                food: {
                    budget: 1200,
                    midRange: 2500,
                    luxury: 5000
                },
                activities: {
                    budget: 2000,
                    midRange: 4000,
                    luxury: 7000
                },
                transport: {
                    local: 1000,
                    airport: 3500
                }
            },
            "mumbai": {
                dailyBudget: 6500,
                accommodation: {
                    budget: 3000,
                    midRange: 6000,
                    luxury: 12000
                },
                food: {
                    budget: 1000,
                    midRange: 2000,
                    luxury: 4000
                },
                activities: {
                    budget: 1200,
                    midRange: 2500,
                    luxury: 4500
                },
                transport: {
                    local: 500,
                    airport: 1800
                }
            },
            "manali": {
                dailyBudget: 5500,
                accommodation: {
                    budget: 2500,
                    midRange: 5000,
                    luxury: 10000
                },
                food: {
                    budget: 900,
                    midRange: 1800,
                    luxury: 3600
                },
                activities: {
                    budget: 1500,
                    midRange: 3000,
                    luxury: 5000
                },
                transport: {
                    local: 600,
                    airport: 2000
                }
            },
            "ooty": {
                dailyBudget: 5000,
                accommodation: {
                    budget: 2500,
                    midRange: 5000,
                    luxury: 10000
                },
                food: {
                    budget: 900,
                    midRange: 1800,
                    luxury: 3600
                },
                activities: {
                    budget: 1000,
                    midRange: 2000,
                    luxury: 4000
                },
                transport: {
                    local: 500,
                    airport: 1800
                }
            },
            "delhi": {
                dailyBudget: 6000,
                accommodation: {
                    budget: 3000,
                    midRange: 6000,
                    luxury: 12000
                },
                food: {
                    budget: 1000,
                    midRange: 2000,
                    luxury: 4000
                },
                activities: {
                    budget: 1000,
                    midRange: 2000,
                    luxury: 4000
                },
                transport: {
                    local: 500,
                    airport: 1800
                }
            }
        };

        // Initialize when DOM is loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initialize());
        } else {
            this.initialize();
        }
    }

    initialize() {
        this.initializeCalculator();
        this.populateDestinations();
        this.setupFormValidation();
        this.setupSelectListeners();
    }

    initializeCalculator() {
        const form = document.getElementById('budget-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.calculateBudget();
            });
        }
    }

    setupSelectListeners() {
        // Add change event listeners to all select elements
        const selects = document.querySelectorAll('select');
        selects.forEach(select => {
            select.addEventListener('change', (e) => {
                if (select.id === 'destination') {
                    this.updateDestinationInfo();
                }
                // Enable the select after user interaction
                select.disabled = false;
            });
        });
    }

    setupFormValidation() {
        const inputs = document.querySelectorAll('select, input[type="number"]');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.type === 'number') {
                    const value = parseInt(input.value);
                    if (value >= parseInt(input.min) && value <= parseInt(input.max)) {
                        input.setCustomValidity('');
                    } else {
                        input.setCustomValidity(`Please enter a value between ${input.min} and ${input.max}`);
                    }
                }
            });
        });
    }

    populateDestinations() {
        const destinationSelect = document.getElementById('destination');
        if (!destinationSelect) return;

        // Clear existing options
        destinationSelect.innerHTML = '<option value="">Select Destination</option>';

        // Add destinations
        Object.keys(this.destinations).forEach(dest => {
            const option = document.createElement('option');
            option.value = dest;
            option.textContent = dest.charAt(0).toUpperCase() + dest.slice(1);
            destinationSelect.appendChild(option);
        });
    }

    updateDestinationInfo() {
        const destination = document.getElementById('destination').value;
        if (!destination) return;

        const dest = this.destinations[destination];
        if (!dest) return;

        // Update accommodation options
        const accommodationSelect = document.getElementById('accommodation');
        if (accommodationSelect) {
            accommodationSelect.innerHTML = `
                <option value="">Select Type</option>
                <option value="budget">Budget (₹${dest.accommodation.budget}/night)</option>
                <option value="midRange">Mid-Range (₹${dest.accommodation.midRange}/night)</option>
                <option value="luxury">Luxury (₹${dest.accommodation.luxury}/night)</option>
            `;
            accommodationSelect.disabled = false;
        }

        // Update food options
        const foodSelect = document.getElementById('food');
        if (foodSelect) {
            foodSelect.innerHTML = `
                <option value="">Select Preference</option>
                <option value="budget">Budget (₹${dest.food.budget}/day)</option>
                <option value="midRange">Mid-Range (₹${dest.food.midRange}/day)</option>
                <option value="luxury">Luxury (₹${dest.food.luxury}/day)</option>
            `;
            foodSelect.disabled = false;
        }

        // Update activities options
        const activitiesSelect = document.getElementById('activities');
        if (activitiesSelect) {
            activitiesSelect.innerHTML = `
                <option value="">Select Level</option>
                <option value="budget">Basic (₹${dest.activities.budget}/day)</option>
                <option value="midRange">Standard (₹${dest.activities.midRange}/day)</option>
                <option value="luxury">Premium (₹${dest.activities.luxury}/day)</option>
            `;
            activitiesSelect.disabled = false;
        }
    }

    showLoadingState() {
        const calculateBtn = document.querySelector('.calculate-btn');
        if (calculateBtn) {
            calculateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Calculating...';
            calculateBtn.disabled = true;
        }
    }

    hideLoadingState() {
        const calculateBtn = document.querySelector('.calculate-btn');
        if (calculateBtn) {
            calculateBtn.innerHTML = '<i class="fas fa-calculator"></i> Calculate Budget';
            calculateBtn.disabled = false;
        }
    }

    calculateBudget() {
        this.showLoadingState();
        
        if (!this.validateInputs()) {
            this.hideLoadingState();
            return;
        }

        setTimeout(() => {
            this.updateCalculations();
            this.hideLoadingState();
            this.showResults();
        }, 1000);
    }

    validateInputs() {
        const destination = document.getElementById('destination').value;
        const duration = parseInt(document.getElementById('duration').value);
        const travelers = parseInt(document.getElementById('travelers').value);
        const accommodation = document.getElementById('accommodation').value;
        const food = document.getElementById('food').value;
        const activities = document.getElementById('activities').value;

        if (!destination) {
            this.showError('Please select a destination');
            return false;
        }

        if (!duration || duration < 1 || duration > 30) {
            this.showError('Please enter a valid duration (1-30 days)');
            return false;
        }

        if (!travelers || travelers < 1 || travelers > 10) {
            this.showError('Please enter a valid number of travelers (1-10)');
            return false;
        }

        if (!accommodation) {
            this.showError('Please select an accommodation type');
            return false;
        }

        if (!food) {
            this.showError('Please select a food preference');
            return false;
        }

        if (!activities) {
            this.showError('Please select an activity level');
            return false;
        }

        return true;
    }

    showError(message) {
        alert(message);
    }

    updateCalculations() {
        const destination = document.getElementById('destination').value;
        if (!destination) return;

        const duration = parseInt(document.getElementById('duration').value) || 0;
        const travelers = parseInt(document.getElementById('travelers').value) || 0;
        const accommodationType = document.getElementById('accommodation').value;
        const foodType = document.getElementById('food').value;
        const activitiesType = document.getElementById('activities').value;
        const localTransport = document.getElementById('local-transport').checked;
        const airportTransfer = document.getElementById('airport-transfer').checked;

        const dest = this.destinations[destination];

        // Calculate costs
        const accommodationCost = dest.accommodation[accommodationType] * duration * travelers;
        const foodCost = dest.food[foodType] * duration * travelers;
        const activitiesCost = dest.activities[activitiesType] * duration * travelers;
        
        let transportCost = 0;
        if (localTransport) {
            transportCost += dest.transport.local * duration * travelers;
        }
        if (airportTransfer) {
            transportCost += dest.transport.airport * travelers * 2; // Round trip
        }

        const totalCost = accommodationCost + foodCost + activitiesCost + transportCost;
        const perPerson = totalCost / travelers;

        // Update UI with animations
        this.updateUIWithAnimation('accommodation-cost', accommodationCost);
        this.updateUIWithAnimation('food-cost', foodCost);
        this.updateUIWithAnimation('activities-cost', activitiesCost);
        this.updateUIWithAnimation('transport-cost', transportCost);
        this.updateUIWithAnimation('total-cost', totalCost);
        this.updateUIWithAnimation('per-person', perPerson);
    }

    updateUIWithAnimation(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.style.opacity = '0';
            setTimeout(() => {
                element.textContent = `₹${value.toLocaleString()}`;
                element.style.opacity = '1';
            }, 200);
        }
    }

    showResults() {
        const results = document.getElementById('results');
        if (results) {
            results.style.display = 'block';
            results.classList.add('show');
            results.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Initialize calculator
window.budgetCalculator = new TravelBudgetCalculator(); 