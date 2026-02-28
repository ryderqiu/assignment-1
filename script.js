// script.js

document.addEventListener('DOMContentLoaded', () => {
    // --- UI Element References ---
    const homeScreen = document.getElementById('home-screen');
    const physicsCalculatorSection = document.getElementById('physics-calculator');
    const mathCalculatorSection = document.getElementById('math-calculator');
    const chemistryCalculatorSection = document.getElementById('chemistry-calculator'); // New

    const physicsModeBtn = document.getElementById('physics-mode-btn');
    const mathModeBtn = document.getElementById('math-mode-btn');
    const chemistryModeBtn = document.getElementById('chemistry-mode-btn'); // New
    const backToHomeBtns = document.querySelectorAll('.back-to-home-btn');

    // --- Physics Calculator Elements ---
    const formulaSelect = document.getElementById('formula-select');
    const formulaExplanationDiv = document.getElementById('formula-explanation');
    const inputFieldsDiv = document.getElementById('input-fields');
    const calculateButton = document.getElementById('calculate-button');
    const clearButton = document.getElementById('clear-button');
    const resultDisplay = document.getElementById('result-display');
    const errorDisplay = document.getElementById('error-display');
    const physicsHistoryDiv = document.getElementById('physics-history');
    const clearPhysicsHistoryBtn = document.getElementById('clear-physics-history');

    // --- Math Calculator Elements ---
    const mathNumberButtons = document.querySelectorAll('[data-number]');
    const mathOperationButtons = document.querySelectorAll('[data-operation]');
    const mathEqualsButton = document.querySelector('[data-equals]');
    const mathDeleteButton = document.querySelector('[data-delete]');
    const mathClearButton = document.querySelector('[data-clear]');
    const mathSquareButton = document.querySelector('[data-square]');
    const mathSqrtButton = document.querySelector('[data-sqrt]');
    const mathNegateButton = document.querySelector('[data-negate]');
    const previousOperandTextElement = document.querySelector('[data-previous-operand]');
    const currentOperandTextElement = document.querySelector('[data-current-operand]');
    const mathHistoryDiv = document.getElementById('math-history');
    const clearMathHistoryBtn = document.getElementById('clear-math-history');

    // --- Chemistry Calculator Elements --- (New)
    const chemistryFormulaSelect = document.getElementById('chemistry-formula-select');
    const chemistryFormulaExplanationDiv = document.getElementById('chemistry-formula-explanation');
    const chemistryInputFieldsDiv = document.getElementById('chemistry-input-fields');
    const chemistryCalculateButton = document.getElementById('chemistry-calculate-button');
    const chemistryClearButton = document.getElementById('chemistry-clear-button');
    const chemistryResultDisplay = document.getElementById('chemistry-result-display');
    const chemistryErrorDisplay = document.getElementById('chemistry-error-display');
    const chemistryHistoryDiv = document.getElementById('chemistry-history');
    const clearChemistryHistoryBtn = document.getElementById('clear-chemistry-history');


    // --- History Arrays ---
    let physicsHistory = [];
    let mathHistory = [];
    let chemistryHistory = []; // New

    // --- Mode Switching Logic ---
    function showSection(sectionToShow) {
        homeScreen.style.display = 'none';
        physicsCalculatorSection.style.display = 'none';
        mathCalculatorSection.style.display = 'none';
        chemistryCalculatorSection.style.display = 'none'; // New

        sectionToShow.style.display = 'block';
        if (sectionToShow.id === 'physics-calculator') {
            displayPhysicsHistory();
        } else if (sectionToShow.id === 'math-calculator') {
            displayMathHistory();
        } else if (sectionToShow.id === 'chemistry-calculator') { // New
            displayChemistryHistory();
        }
    }

    // --- Event Listeners for Mode Cards ---
    document.querySelector('.physics-btn').addEventListener('click', () => {
        showSection(physicsCalculatorSection);
        formulaSelect.value = ""; // Reset formula selection
        generateInputFields(""); // Clear fields
    });

    document.querySelector('.math-btn').addEventListener('click', () => {
        showSection(mathCalculatorSection);
        calculator.clear();
        calculator.updateDisplay();
    });

    document.querySelector('.chemistry-btn').addEventListener('click', () => {
        showSection(chemistryCalculatorSection);
        chemistryFormulaSelect.value = ""; // Reset formula selection
        generateChemistryInputFields(""); // Clear fields
    });

    // --- General Back to Home Buttons ---
    backToHomeBtns.forEach(button => {
        button.addEventListener('click', () => {
            showSection(homeScreen);
        });
    });

    // --- Header Navigation Links ---
    document.querySelectorAll('.main-nav ul li a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default anchor click behavior
            const targetId = link.getAttribute('href');
            if (targetId === '#') { // Assuming '#' is for home
                showSection(homeScreen);
            } else {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    showSection(targetSection);
                }
            }
        });
    });


    // --- Physics Formula Data ---
    const formulas = {
        "": { name: "--請選擇一個公式--", variables: [], calculate: () => null, explanation: "" },
        "kinematics_v_final": {
            name: "運動學: 末速度 (v = u + at)",
            variables: [
                { id: "initial_velocity", label: "初速度 (u)", unit: "m/s" },
                { id: "acceleration", label: "加速度 (a)", unit: "m/s²" },
                { id: "time", label: "時間 (t)", unit: "s" }
            ],
            calculate: (u, a, t) => u + (a * t),
            explanation: "此公式計算在給定初速度 (u)、恆定加速度 (a) 和時間 (t) 後的最終速度 (v)。"
        },
        "kinematics_displacement": {
            name: "運動學: 位移 (s = ut + 0.5at²)",
            variables: [
                { id: "initial_velocity", label: "初速度 (u)", unit: "m/s" },
                { id: "acceleration", label: "加速度 (a)", unit: "m/s²" },
                { id: "time", label: "時間 (t)", unit: "s" }
            ],
            calculate: (u, a, t) => (u * t) + (0.5 * a * t * t),
            explanation: "此公式計算在給定初速度 (u)、恆定加速度 (a) 和時間 (t) 內的位移 (s)。"
        },
        "ohms_law": {
            name: "歐姆定律 (V = IR)",
            variables: [
                { id: "current", label: "電流 (I)", unit: "A" },
                { id: "resistance", label: "電阻 (R)", unit: "Ω" }
            ],
            calculate: (I, R) => I * R,
            explanation: "歐姆定律指出，通過導體的電流 (I) 與其兩端的電壓 (V) 成正比，與電阻 (R) 成反比。"
        },
        "power_watts": {
            name: "電功率 (P = VI)",
            variables: [
                { id: "voltage", label: "電壓 (V)", unit: "V" },
                { id: "current", label: "電流 (I)", unit: "A" }
            ],
            calculate: (V, I) => V * I,
            explanation: "此公式計算電路中消耗或產生的電功率 (P)，即電壓 (V) 和電流 (I) 的乘積。"
        },
        "force": {
            name: "力 (F = ma)",
            variables: [
                { id: "mass", label: "質量 (m)", unit: "kg" },
                { id: "acceleration", label: "加速度 (a)", unit: "m/s²" }
            ],
            calculate: (m, a) => m * a,
            explanation: "牛頓第二運動定律。一個物體所受的淨力 (F) 等於其質量 (m) 與加速度 (a) 的乘積。"
        },
        "work": { // New Formula: Work
            name: "功 (Work = Fd cosθ)",
            variables: [
                { id: "force_w", label: "力 (F)", unit: "N" },
                { id: "distance_w", label: "距離 (d)", unit: "m" },
                { id: "angle_w", label: "角度 (θ)", unit: "degree" }
            ],
            calculate: (F, d, theta) => F * d * Math.cos(theta * Math.PI / 180),
            explanation: "計算由一個恆力 (F) 在物體沿直線移動一段距離 (d) 時所作的功 (Work)。θ 是力與位移方向之間的夾角。"
        },
        "power_wt": { // New Formula: Power (Work/time)
            name: "功率 (Power = W/t)",
            variables: [
                { id: "work_p", label: "功 (W)", unit: "J" },
                { id: "time_p", label: "時間 (t)", unit: "s" }
            ],
            calculate: (W, t) => W / t,
            explanation: "功率 (Power) 是作功 (W) 的速率，即單位時間 (t) 內所作的功。"
        },
        "kinetic_energy": { // New Formula: Kinetic Energy
            name: "動能 (Kinetic Energy = 0.5mv²)",
            variables: [
                { id: "mass_ke", label: "質量 (m)", unit: "kg" },
                { id: "velocity_ke", label: "速度 (v)", unit: "m/s" }
            ],
            calculate: (m, v) => 0.5 * m * v * v,
            explanation: "動能 (Kinetic Energy) 是一個物體因其運動而擁有的能量，取決於其質量 (m) 和速度 (v)。"
        },
        "potential_energy": { // New Formula: Potential Energy
            name: "位能 (Potential Energy = mgh)",
            variables: [
                { id: "mass_pe", label: "質量 (m)", unit: "kg" },
                { id: "gravity_pe", label: "重力加速度 (g)", unit: "m/s²" }, // Assuming standard gravity (9.81 m/s²) if not provided.
                { id: "height_pe", label: "高度 (h)", unit: "m" }
            ],
            calculate: (m, g, h) => m * g * h,
            explanation: "重力位能 (Potential Energy) 是物體因其在重力場中的位置而儲存的能量，取決於其質量 (m)、重力加速度 (g) 和高度 (h)。"
        },
        "wave_speed": { // New Formula: Wave Speed
            name: "波速 (Wave Speed = fλ)",
            variables: [
                { id: "frequency_ws", label: "頻率 (f)", unit: "Hz" },
                { id: "wavelength_ws", label: "波長 (λ)", unit: "m" }
            ],
            calculate: (f, lambda) => f * lambda,
            explanation: "波速 (Wave Speed) 是波形傳播的速度，等於其頻率 (f) 和波長 (λ) 的乘積。"
        }
    };

    // --- Physics Calculator Functions ---
    function populateFormulaDropdown() {
        for (const key in formulas) {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = formulas[key].name;
            formulaSelect.appendChild(option);
        }
    }

    const generateInputFields = (selectedFormula) => {
        inputFieldsDiv.innerHTML = '';
        resultDisplay.textContent = '';
        errorDisplay.textContent = '';
        formulaExplanationDiv.innerHTML = ''; // Use innerHTML to allow adding elements

        if (!selectedFormula || !formulas[selectedFormula]) {
            calculateButton.disabled = true;
            clearButton.disabled = true;
            
            // Add placeholder text when no formula is selected
            formulaExplanationDiv.innerHTML = '<p class="placeholder-text">請從上方選擇一個公式以查看其解釋。</p>';
            inputFieldsDiv.innerHTML = '<p class="placeholder-text">選擇公式後，此處將顯示輸入欄位。</p>';
            return;
        }

        const formula = formulas[selectedFormula];
        formulaExplanationDiv.textContent = formula.explanation; // Set the explanation text

        formula.variables.forEach(variable => {
            const inputGroup = document.createElement('div');
            inputGroup.classList.add('input-group');

            const label = document.createElement('label');
            label.setAttribute('for', variable.id);
            label.textContent = `${variable.label} (${variable.unit}):`;

            const input = document.createElement('input');
            input.type = 'number';
            input.id = variable.id;
            input.name = variable.id;
            input.step = 'any';
            input.placeholder = `輸入 ${variable.label}`;

            inputGroup.appendChild(label);
            inputGroup.appendChild(input);
            inputFieldsDiv.appendChild(inputGroup);
        });

        if (formula.variables.length > 0) {
            calculateButton.disabled = false;
            clearButton.disabled = false;
        } else {
            calculateButton.disabled = true;
            clearButton.disabled = true;
        }
    };

    function addPhysicsToHistory(formulaName, inputs, result, unit) {
        const historyEntry = {
            formula: formulaName,
            inputs: inputs,
            result: `${result.toFixed(4)} ${unit}`,
            timestamp: new Date().toLocaleString()
        };
        physicsHistory.unshift(historyEntry); // Add to the beginning
        if (physicsHistory.length > 10) physicsHistory.pop(); // Keep history to last 10 entries
        displayPhysicsHistory();
    }

    function displayPhysicsHistory() {
        physicsHistoryDiv.innerHTML = '';
        if (physicsHistory.length === 0) {
            physicsHistoryDiv.innerHTML = '<p>尚無計算歷史。</p>';
            clearPhysicsHistoryBtn.style.display = 'none';
        } else {
            physicsHistory.forEach((entry) => {
                const historyItem = document.createElement('div');
                historyItem.classList.add('history-item');
                let inputDetails = Object.entries(entry.inputs)
                                        .map(([key, value]) => `${key}: ${value}`)
                                        .join(', ');
                historyItem.innerHTML = `
                    <p><strong>${entry.formula}</strong></p>
                    <p>輸入: ${inputDetails}</p>
                    <p>結果: ${entry.result}</p>
                    <small>${entry.timestamp}</small>
                `;
                physicsHistoryDiv.appendChild(historyItem);
            });
            clearPhysicsHistoryBtn.style.display = 'block';
        }
    }

    // --- Physics Calculator Event Listeners ---
    formulaSelect.addEventListener('change', (event) => {
        generateInputFields(event.target.value);
    });

    calculateButton.addEventListener('click', () => {
        errorDisplay.textContent = '';
        resultDisplay.textContent = '';

        const selectedFormulaKey = formulaSelect.value;
        if (!selectedFormulaKey) {
            errorDisplay.textContent = '請先選擇一個公式。';
            return;
        }

        const formula = formulas[selectedFormulaKey];
        const inputValues = {};
        let hasError = false;

        formula.variables.forEach(variable => {
            const inputElement = document.getElementById(variable.id);
            if (inputElement) {
                const value = parseFloat(inputElement.value);
                if (isNaN(value)) {
                    errorDisplay.textContent = `請為 ${variable.label} 輸入一個有效數字。`;
                    hasError = true;
                }
                inputValues[variable.label] = value; // Store with label for history
            } else {
                errorDisplay.textContent = `缺少 ${variable.label} 的輸入欄位。`;
                hasError = true;
            }
        });

        if (hasError) {
            return;
        }

        try {
            const result = formula.calculate(...Object.values(inputValues));
            if (isNaN(result) || !isFinite(result)) {
                errorDisplay.textContent = "計算結果為無效數字（例如，除以零）。";
            } else {
                let resultUnit = "";
                switch(selectedFormulaKey) {
                    case "kinematics_v_final":
                        resultUnit = "m/s";
                        break;
                    case "kinematics_displacement":
                        resultUnit = "m";
                        break;
                    case "ohms_law":
                        resultUnit = "V";
                        break;
                    case "power_watts":
                        resultUnit = "W";
                        break;
                    case "force":
                        resultUnit = "N";
                        break;
                    case "work":
                        resultUnit = "J";
                        break;
                    case "power_wt":
                        resultUnit = "W";
                        break;
                    case "kinetic_energy":
                        resultUnit = "J";
                        break;
                    case "potential_energy":
                        resultUnit = "J";
                        break;
                    case "wave_speed":
                        resultUnit = "m/s";
                        break;
                }
                resultDisplay.textContent = `結果: ${result.toFixed(4)} ${resultUnit}`;
                addPhysicsToHistory(formula.name, inputValues, result, resultUnit);
            }
        } catch (e) {
            errorDisplay.textContent = `計算過程中發生錯誤: ${e.message}`;
        }
    });

    clearButton.addEventListener('click', () => {
        const selectedFormulaKey = formulaSelect.value;
        if (selectedFormulaKey) {
            const formula = formulas[selectedFormulaKey];
            formula.variables.forEach(variable => {
                const inputElement = document.getElementById(variable.id);
                if (inputElement) {
                    inputElement.value = '';
                }
            });
        }
        resultDisplay.textContent = '';
        errorDisplay.textContent = '';
    });

    clearPhysicsHistoryBtn.addEventListener('click', () => {
        physicsHistory = [];
        displayPhysicsHistory();
    });

    // --- Math Calculator Class ---
    class Calculator {
        constructor(previousOperandTextElement, currentOperandTextElement) {
            this.previousOperandTextElement = previousOperandTextElement;
            this.currentOperandTextElement = currentOperandTextElement;
            this.clear();
        }

        clear() {
            this.currentOperand = '0';
            this.previousOperand = '';
            this.operation = undefined;
        }

        delete() {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
            if (this.currentOperand === '') {
                this.currentOperand = '0';
            }
        }

        appendNumber(number) {
            if (number === '.' && this.currentOperand.includes('.')) return;
            if (this.currentOperand === '0' && number !== '.') {
                this.currentOperand = number.toString();
            } else {
                this.currentOperand = this.currentOperand.toString() + number.toString();
            }
        }

        chooseOperation(operation) {
            if (this.currentOperand === '') return;
            if (this.previousOperand !== '') {
                this.compute();
            }
            this.operation = operation;
            this.previousOperand = this.currentOperand;
            this.currentOperand = '';
        }

        compute() {
            let computation;
            const prev = parseFloat(this.previousOperand);
            const current = parseFloat(this.currentOperand);
            if (isNaN(prev) || isNaN(current)) return;
            let expression = `${this.getDisplayNumber(prev)} ${this.operation} ${this.getDisplayNumber(current)}`;

            switch (this.operation) {
                case '+':
                    computation = prev + current;
                    break;
                case '-':
                    computation = prev - current;
                    break;
                case 'x':
                    computation = prev * current;
                    break;
                case '÷':
                    if (current === 0) {
                        this.currentOperand = '錯誤'; // Division by zero
                        this.previousOperand = '';
                        this.operation = undefined;
                        return;
                    }
                    computation = prev / current;
                    break;
                default:
                    return;
            }
            this.currentOperand = computation;
            this.addHistory(expression, computation);
            this.operation = undefined;
            this.previousOperand = '';
        }

        square() {
            const current = parseFloat(this.currentOperand);
            if (isNaN(current)) return;
            const expression = `${this.getDisplayNumber(current)}²`;
            const computation = current * current;
            this.currentOperand = computation;
            this.addHistory(expression, computation);
        }

        sqrt() {
            const current = parseFloat(this.currentOperand);
            if (isNaN(current)) return;
            if (current < 0) {
                this.currentOperand = '錯誤';
                return;
            }
            const expression = `√${this.getDisplayNumber(current)}`;
            const computation = Math.sqrt(current);
            this.currentOperand = computation;
            this.addHistory(expression, computation);
        }

        negate() {
            const current = parseFloat(this.currentOperand);
            if (isNaN(current) || current === 0) return;
            this.currentOperand = current * -1;
            // No history added for negate as it's a direct modification
        }

        addHistory(expression, result) {
            const historyEntry = {
                expression: expression,
                result: this.getDisplayNumber(result),
                timestamp: new Date().toLocaleString()
            };
            mathHistory.unshift(historyEntry); // Add to the beginning
            if (mathHistory.length > 10) mathHistory.pop(); // Keep history to last 10 entries
            displayMathHistory();
        }

        getDisplayNumber(number) {
            const stringNumber = number.toString();
            const integerDigits = parseFloat(stringNumber.split('.')[0]);
            const decimalDigits = stringNumber.split('.')[1];
            let integerDisplay;
            if (isNaN(integerDigits)) {
                integerDisplay = '';
            } else {
                integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
            }
            if (decimalDigits != null) {
                return `${integerDisplay}.${decimalDigits}`;
            } else {
                return integerDisplay;
            }
        }

        updateDisplay() {
            // Use the helper function for the current operand text
            this.currentOperandTextElement.textContent = formatNumberForDisplay(this.currentOperand);
            if (this.operation != null) {
                // Use the helper function for the previous operand text as well
                this.previousOperandTextElement.textContent =
                    `${formatNumberForDisplay(this.previousOperand)} ${this.operation}`;
            } else {
                this.previousOperandTextElement.textContent = '';
            }
        }
    }

    // Helper function to format numbers for display in math calculator
    function formatNumberForDisplay(number) {
        if (typeof number === 'string' && (number === '錯誤' || number === 'Infinity' || number === '-Infinity' || number === 'NaN')) {
            return number;
        }
        if (typeof number !== 'number') {
            return number.toString();
        }

        const maxDisplayLength = 12; // Maximum characters to fit in display (including potential negative sign, decimal, and 'e')

        // Attempt to format using toPrecision first for overall significant digits
        let formatted = number.toPrecision(maxDisplayLength);

        // If it's too long, or is a very small/large number that should be in exponential form
        // Adjust precision if needed, or explicitly convert to exponential for very large/small numbers
        if (Math.abs(number) >= 1e12 || Math.abs(number) < 1e-6 && number !== 0) { // Numbers >= 1 trillion or < 0.000001
             formatted = number.toExponential(Math.min(maxDisplayLength - (number < 0 ? 1 : 0) - 5, 8)); // Max 8 decimal places in exponential
        } else if (formatted.length > maxDisplayLength) {
            // If it's still too long after initial toPrecision (e.g., 0.1234567890123)
            // Try toFixed with a calculated number of decimal places
            let integerPartLength = String(Math.floor(Math.abs(number))).length;
            if (number < 0) integerPartLength++; // Account for negative sign
            let decimalPlacesToKeep = Math.max(0, maxDisplayLength - integerPartLength - 1); // -1 for the decimal point itself
            formatted = number.toFixed(decimalPlacesToKeep);

            // If after toFixed it's still too long (e.g., number was 0.00000012345 and toFixed(0) is "0")
            // Re-evaluate with toPrecision if necessary, or simplify
            if (formatted.length > maxDisplayLength) {
                 formatted = number.toPrecision(maxDisplayLength - (number < 0 ? 1 : 0));
            }
        }

        // Now, parse and apply locale-specific grouping if it's not already in exponential form
        if (!formatted.includes('e') && !formatted.includes('E')) {
            const parts = formatted.split('.');
            let integerPart = parseFloat(parts[0]).toLocaleString('en', { maximumFractionDigits: 0 }); // Apply commas to integer part
            if (parts[1]) {
                return `${integerPart}.${parts[1]}`;
            }
            return integerPart;
        }

        return formatted; // Return scientific notation or the final formatted string
    }


    function displayMathHistory() {
        mathHistoryDiv.innerHTML = '';
        if (mathHistory.length === 0) {
            mathHistoryDiv.innerHTML = '<p>尚無計算歷史。</p>';
            clearMathHistoryBtn.style.display = 'none';
        } else {
            mathHistory.forEach((entry) => {
                const historyItem = document.createElement('div');
                historyItem.classList.add('history-item');
                historyItem.innerHTML = `
                    <p><strong>${entry.expression}</strong> = ${entry.result}</p>
                    <small>${entry.timestamp}</small>
                `;
                mathHistoryDiv.appendChild(historyItem);
            });
            clearMathHistoryBtn.style.display = 'block';
        }
    }

    clearMathHistoryBtn.addEventListener('click', () => {
        mathHistory = [];
        displayMathHistory();
    });

    // --- Math Calculator Initialization and Event Listeners ---
    const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

    mathNumberButtons.forEach(button => {
        button.addEventListener('click', () => {
            calculator.appendNumber(button.textContent);
            calculator.updateDisplay();
        });
    });

    mathOperationButtons.forEach(button => {
        button.addEventListener('click', () => {
            calculator.chooseOperation(button.textContent);
            calculator.updateDisplay();
        });
    });

    mathEqualsButton.addEventListener('click', () => {
        calculator.compute();
        calculator.updateDisplay();
    });

    mathClearButton.addEventListener('click', () => {
        calculator.clear();
        calculator.updateDisplay();
    });

    mathDeleteButton.addEventListener('click', () => {
        calculator.delete();
        calculator.updateDisplay();
    });

    mathSquareButton.addEventListener('click', () => {
        calculator.square();
        calculator.updateDisplay();
    });

    mathSqrtButton.addEventListener('click', () => {
        calculator.sqrt();
        calculator.updateDisplay();
    });

    mathNegateButton.addEventListener('click', () => {
        calculator.negate();
        calculator.updateDisplay();
    });


    // --- Chemistry Calculator Data and Logic --- (New)
    const atomicMasses = {
        "H": 1.008, "He": 4.0026, "Li": 6.94, "Be": 9.0122, "B": 10.81, "C": 12.011, "N": 14.007, "O": 15.999, "F": 18.998, "Ne": 20.180,
        "Na": 22.990, "Mg": 24.305, "Al": 26.982, "Si": 28.085, "P": 30.974, "S": 32.06, "Cl": 35.453, "Ar": 39.948, "K": 39.098, "Ca": 40.078,
        "Fe": 55.845, "Cu": 63.546, "Zn": 65.38, "Ag": 107.868, "I": 126.904, "Ba": 137.327, "Au": 196.967, "Hg": 200.59, "Pb": 207.2, "U": 238.0289
    };

    function parseChemicalFormula(formulaString) {
        const elements = {};
        const regex = /([A-Z][a-z]*)(\d*)/g;
        let match;
        while ((match = regex.exec(formulaString)) !== null) {
            const element = match[1];
            const count = parseInt(match[2] || '1', 10);
            elements[element] = (elements[element] || 0) + count;
        }
        return elements;
    }

    function calculateMolarMass(formulaString) {
        const elements = parseChemicalFormula(formulaString);
        let molarMass = 0;
        for (const element in elements) {
            if (atomicMasses[element]) {
                molarMass += atomicMasses[element] * elements[element];
            } else {
                throw new Error(`未知元素: ${element}`);
            }
        }
        return molarMass;
    }

    const chemistryFormulas = {
        "": { name: "--請選擇一個化學公式--", variables: [], calculate: () => null, explanation: "" },
        "molar_mass": {
            name: "摩爾質量 (Molar Mass)",
            variables: [
                { id: "chemical_formula", label: "化學式", unit: "", type: "text" }
            ],
            calculate: (formula) => calculateMolarMass(formula),
            explanation: "計算化學式中所有原子的原子質量總和。結果以克/摩爾 (g/mol) 為單位。"
        },
        "molarity": {
            name: "莫耳濃度 (Molarity = mol/L)",
            variables: [
                { id: "moles", label: "莫耳數 (mol)", unit: "mol", type: "number" },
                { id: "volume_L", label: "體積 (L)", unit: "L", type: "number" }
            ],
            calculate: (moles, volume_L) => {
                if (volume_L === 0) throw new Error("體積不能為零。");
                return moles / volume_L;
            },
            explanation: "莫耳濃度 (M) 是指每升溶液中所含溶質的莫耳數。這是化學中衡量濃度的常用單位。"
        },
        "dilution": {
            name: "稀釋 (M1V1 = M2V2)",
            variables: [
                { id: "M1", label: "初始濃度 (M1)", unit: "M", type: "number", optional: true },
                { id: "V1", label: "初始體積 (V1)", unit: "L", type: "number", optional: true },
                { id: "M2", label: "最終濃度 (M2)", unit: "M", type: "number", optional: true },
                { id: "V2", label: "最終體積 (V2)", unit: "L", type: "number", optional: true }
            ],
            calculate: (M1, V1, M2, V2) => {
                const defined = [M1, V1, M2, V2].filter(v => v !== undefined && !isNaN(v));
                if (defined.length !== 3) {
                    throw new Error("請輸入三個已知值以計算未知值。");
                }

                if (M1 === undefined || isNaN(M1)) return (M2 * V2) / V1;
                if (V1 === undefined || isNaN(V1)) return (M2 * V2) / M1;
                if (M2 === undefined || isNaN(M2)) return (M1 * V1) / V2;
                if (V2 === undefined || isNaN(V2)) return (M1 * V1) / M2;
            },
            explanation: "稀釋公式用於計算將一種儲備溶液稀釋至較低濃度時的關係。請輸入任意三個值以計算第四個未知值。"
        },
        "ideal_gas_law": {
            name: "理想氣體定律 (PV = nRT)",
            variables: [
                { id: "pressure_atm", label: "壓力 (P)", unit: "atm", type: "number", optional: true },
                { id: "volume_L_gas", label: "體積 (V)", unit: "L", type: "number", optional: true },
                { id: "moles_n", label: "莫耳數 (n)", unit: "mol", type: "number", optional: true },
                { id: "temperature_K", label: "溫度 (T)", unit: "K", type: "number", optional: true }
            ],
            calculate: (P, V, n, T) => {
                const R = 0.08206; // Ideal gas constant in L·atm/(mol·K)
                const defined = [P, V, n, T].filter(v => v !== undefined && !isNaN(v));
                if (defined.length !== 3) {
                    throw new Error("請輸入三個已知值以計算未知值。");
                }
                if (P === undefined || isNaN(P)) return (n * R * T) / V; // Calculate P
                if (V === undefined || isNaN(V)) return (n * R * T) / P; // Calculate V
                if (n === undefined || isNaN(n)) return (P * V) / (R * T); // Calculate n
                if (T === undefined || isNaN(T)) return (P * V) / (n * R); // Calculate T
            },
            explanation: "理想氣體定律描述了理想氣體在特定條件下的壓力 (P)、體積 (V)、莫耳數 (n) 和溫度 (T) 之間的關係。R 是理想氣體常數。請輸入任意三個值以計算第四個未知值。"
        },
        "moles_from_mass": {
            name: "莫耳數換算 (Mass/Molar Mass)",
            variables: [
                { id: "mass_g", label: "質量 (g)", unit: "g", type: "number" },
                { id: "molar_mass_g_mol", label: "摩爾質量 (g/mol)", unit: "g/mol", type: "number" }
            ],
            calculate: (mass, molarMass) => {
                if (molarMass === 0) throw new Error("摩爾質量不能為零。");
                return mass / molarMass;
            },
            explanation: "根據物質的質量 (以克為單位) 和其摩爾質量 (g/mol)，計算該物質的莫耳數。"
        },
        "percent_yield": {
            name: "產率 (%)",
            variables: [
                { id: "actual_yield", label: "實際產量", unit: "g", type: "number" },
                { id: "theoretical_yield", label: "理論產量", unit: "g", type: "number" }
            ],
            calculate: (actual, theoretical) => {
                if (theoretical === 0) throw new Error("理論產量不能為零。");
                return (actual / theoretical) * 100;
            },
            explanation: "百分比產率是衡量化學反應效率的指標，計算方式為實際產量與理論產量的比率，再乘以 100%。"
        }
    };

    function populateChemistryFormulaDropdown() {
        for (const key in chemistryFormulas) {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = chemistryFormulas[key].name;
            chemistryFormulaSelect.appendChild(option);
        }
    }

    const generateChemistryInputFields = (selectedFormula) => {
        chemistryInputFieldsDiv.innerHTML = '';
        chemistryResultDisplay.textContent = '';
        chemistryErrorDisplay.textContent = '';
        chemistryFormulaExplanationDiv.innerHTML = ''; // Use innerHTML to allow adding elements

        if (!selectedFormula || !chemistryFormulas[selectedFormula]) {
            chemistryCalculateButton.disabled = true;
            chemistryClearButton.disabled = true;
            
            // Add placeholder text when no formula is selected
            chemistryFormulaExplanationDiv.innerHTML = '<p class="placeholder-text">請從上方選擇一個化學公式以查看其解釋。</p>';
            chemistryInputFieldsDiv.innerHTML = '<p class="placeholder-text">選擇公式後，此處將顯示輸入欄位。</p>';
            return;
        }

        const formula = chemistryFormulas[selectedFormula];
        chemistryFormulaExplanationDiv.textContent = formula.explanation; // Set the explanation text

        formula.variables.forEach(variable => {
            const inputGroup = document.createElement('div');
            inputGroup.classList.add('input-group');

            const label = document.createElement('label');
            label.setAttribute('for', variable.id);
            label.textContent = `${variable.label} ${variable.unit ? `(${variable.unit})` : ''}:`;

            const input = document.createElement('input');
            input.type = variable.type || 'number';
            input.id = variable.id;
            input.name = variable.id;
            input.step = 'any';
            input.placeholder = `輸入 ${variable.label}`;
            if (variable.optional) {
                input.classList.add('optional-input'); // Add a class for optional inputs
            }

            inputGroup.appendChild(label);
            inputGroup.appendChild(input);
            chemistryInputFieldsDiv.appendChild(inputGroup);
        });

        if (formula.variables.length > 0) {
            chemistryCalculateButton.disabled = false;
            chemistryClearButton.disabled = false;
        } else {
            chemistryCalculateButton.disabled = true;
            chemistryClearButton.disabled = true;
        }
    };

    function addChemistryToHistory(formulaName, inputs, result, unit = '') {
        const historyEntry = {
            formula: formulaName,
            inputs: inputs,
            result: `${result.toFixed(4)} ${unit}`,
            timestamp: new Date().toLocaleString()
        };
        chemistryHistory.unshift(historyEntry);
        if (chemistryHistory.length > 10) chemistryHistory.pop();
        displayChemistryHistory();
    }

    function displayChemistryHistory() {
        chemistryHistoryDiv.innerHTML = '';
        if (chemistryHistory.length === 0) {
            chemistryHistoryDiv.innerHTML = '<p>尚無計算歷史。</p>';
            clearChemistryHistoryBtn.style.display = 'none';
        } else {
            chemistryHistory.forEach((entry) => {
                const historyItem = document.createElement('div');
                historyItem.classList.add('history-item');
                let inputDetails = Object.entries(entry.inputs)
                                        .map(([key, value]) => `${key}: ${value}`)
                                        .join(', ');
                historyItem.innerHTML = `
                    <p><strong>${entry.formula}</strong></p>
                    <p>輸入: ${inputDetails}</p>
                    <p>結果: ${entry.result}</p>
                    <small>${entry.timestamp}</small>
                `;
                chemistryHistoryDiv.appendChild(historyItem);
            });
            clearChemistryHistoryBtn.style.display = 'block';
        }
    }

    // --- Chemistry Calculator Event Listeners ---
    chemistryFormulaSelect.addEventListener('change', (event) => {
        generateChemistryInputFields(event.target.value);
    });

    chemistryCalculateButton.addEventListener('click', () => {
        chemistryErrorDisplay.textContent = '';
        chemistryResultDisplay.textContent = '';

        const selectedFormulaKey = chemistryFormulaSelect.value;
        if (!selectedFormulaKey) {
            chemistryErrorDisplay.textContent = '請先選擇一個化學公式。';
            return;
        }

        const formula = chemistryFormulas[selectedFormulaKey];
        const inputValues = {};
        const rawInputValues = []; // For dilution, need to pass values as-is
        let hasError = false;

        formula.variables.forEach(variable => {
            const inputElement = document.getElementById(variable.id);
            if (inputElement) {
                if (variable.type === "text") {
                    inputValues[variable.label] = inputElement.value;
                    rawInputValues.push(inputElement.value);
                } else {
                    const value = parseFloat(inputElement.value);
                    if (!variable.optional && isNaN(value)) {
                        chemistryErrorDisplay.textContent = `請為 ${variable.label} 輸入一個有效數字。`;
                        hasError = true;
                    } else if (variable.optional && inputElement.value === '') {
                        inputValues[variable.label] = undefined; // Mark as undefined for optional
                        rawInputValues.push(undefined);
                    } else {
                        inputValues[variable.label] = value;
                        rawInputValues.push(value);
                    }
                }
            } else {
                chemistryErrorDisplay.textContent = `缺少 ${variable.label} 的輸入欄位。`;
                hasError = true;
            }
        });

        if (hasError) {
            return;
        }

        try {
            let result;
            let resultUnit = "";
            let inputsToPass = Object.values(inputValues);

            if (selectedFormulaKey === "dilution") {
                result = formula.calculate(...rawInputValues); // Dilution needs raw values to check for undefined
                const undefinedVarIndex = rawInputValues.findIndex(val => val === undefined);
                if (undefinedVarIndex !== -1) {
                    resultUnit = formula.variables[undefinedVarIndex].unit;
                    // Need to create a copy of inputValues to modify for history without affecting calculation logic
                    const historyInputValues = { ...inputValues };
                    historyInputValues[formula.variables[undefinedVarIndex].label] = '???'; // Mark unknown for history
                    addChemistryToHistory(formula.name, historyInputValues, result, resultUnit);
                } else {
                    addChemistryToHistory(formula.name, inputValues, result, resultUnit);
                }
            } else {
                result = formula.calculate(...inputsToPass);
                // History for non-dilution formulas is added directly after calculation
                addChemistryToHistory(formula.name, inputValues, result, resultUnit);
            }

            if (isNaN(result) || !isFinite(result)) {
                chemistryErrorDisplay.textContent = "計算結果為無效數字（例如，除以零）。";
            } else {
                switch(selectedFormulaKey) {
                    case "molar_mass":
                        resultUnit = "g/mol";
                        break;
                    case "molarity":
                        resultUnit = "M";
                        break;
                    // For dilution, unit is determined by the unknown variable, set above
                }
                chemistryResultDisplay.textContent = `結果: ${result.toFixed(4)} ${resultUnit}`;
                // No need for addChemistryToHistory here, as it's handled above
            }
        } catch (e) {
            chemistryErrorDisplay.textContent = `計算過程中發生錯誤: ${e.message}`;
        }
    });

    chemistryClearButton.addEventListener('click', () => {
        const selectedFormulaKey = chemistryFormulaSelect.value;
        if (selectedFormulaKey) {
            const formula = chemistryFormulas[selectedFormulaKey];
            formula.variables.forEach(variable => {
                const inputElement = document.getElementById(variable.id);
                if (inputElement) {
                    inputElement.value = '';
                }
            });
        }
        chemistryResultDisplay.textContent = '';
        chemistryErrorDisplay.textContent = '';
    });

    clearChemistryHistoryBtn.addEventListener('click', () => {
        chemistryHistory = [];
        displayChemistryHistory();
    });


    // --- Theme Toggle Logic ---
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const currentTheme = localStorage.getItem('theme');

    function applyTheme(theme) {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggleBtn.textContent = '🌙';
        } else {
            document.body.classList.remove('dark-mode');
            themeToggleBtn.textContent = '☀️';
        }
    }

    // Apply saved theme on initial load
    if (currentTheme) {
        applyTheme(currentTheme);
    }

    themeToggleBtn.addEventListener('click', () => {
        let theme;
        if (document.body.classList.contains('dark-mode')) {
            // Switch to light mode
            document.body.classList.remove('dark-mode');
            theme = 'light';
            themeToggleBtn.textContent = '☀️';
        } else {
            // Switch to dark mode
            document.body.classList.add('dark-mode');
            theme = 'dark';
            themeToggleBtn.textContent = '🌙';
        }
        localStorage.setItem('theme', theme);
    });

    // --- Initial Setup ---
    populateFormulaDropdown();
    populateChemistryFormulaDropdown(); // New
    generateInputFields(formulaSelect.value);
    generateChemistryInputFields(chemistryFormulaSelect.value); // New
    showSection(homeScreen);
    displayPhysicsHistory();
    displayMathHistory();
    displayChemistryHistory(); // New
});
