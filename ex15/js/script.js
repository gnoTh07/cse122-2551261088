const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypadEl = document.querySelector(".ban-phim");

const OPERATORS = ["+", "−", "×", "÷"];

let currentExpr = "";
let justCalculated = false;

function formatDisplay(expr) {
    return expr.replace(/([+−×÷])/g, " $1 ").replace(/\s+/g, " ").trim();
}

function updateScreen(resultText) {
    expressionEl.textContent = formatDisplay(currentExpr);
    if (resultText !== undefined) {
        resultEl.textContent = resultText;
    } else if (!currentExpr) {
        resultEl.textContent = "0";
    }
}

function tokenize(expr) {
    const normalized = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
    const tokens = [];
    let i = 0;

    while (i < normalized.length) {
        const ch = normalized[i];
        if (ch === " ") {
            i++;
            continue;
        }
        if (/[0-9.]/.test(ch)) {
            let numStr = "";
            let dotCount = 0;
            while (i < normalized.length && /[0-9.]/.test(normalized[i])) {
                if (normalized[i] === ".") {
                    dotCount++;
                    if (dotCount > 1) {
                        throw new Error("Số thập phân không hợp lệ");
                    }
                }
                numStr += normalized[i];
                i++;
            }
            if (numStr === ".") {
                throw new Error("Biểu thức không hợp lệ");
            }
            tokens.push({ type: "NUM", value: parseFloat(numStr) });
            continue;
        }
        if ("+-*/()%".includes(ch)) {
            tokens.push({ type: ch, value: ch });
            i++;
            continue;
        }
        throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
}

function evaluateExpression(expr) {
    const tokens = tokenize(expr);
    if (tokens.length === 0) {
        return 0;
    }

    let pos = 0;

    function peek() {
        return tokens[pos] || null;
    }

    function consume(expectedType) {
        const tok = tokens[pos];
        if (!tok || (expectedType && tok.type !== expectedType)) {
            throw new Error("Biểu thức không hợp lệ");
        }
        pos++;
        return tok;
    }

    function parseAddSub() {
        let left = parseMulDiv();
        while (peek() && (peek().type === "+" || peek().type === "-")) {
            const op = consume().type;
            const right = parseMulDiv();
            left = op === "+" ? left + right : left - right;
        }
        return left;
    }

    function parseMulDiv() {
        let left = parseUnary();
        while (peek() && (peek().type === "*" || peek().type === "/")) {
            const op = consume().type;
            const right = parseUnary();
            if (op === "/") {
                if (right === 0) {
                    throw new Error("Lỗi chia 0");
                }
                left /= right;
            } else {
                left *= right;
            }
        }
        return left;
    }

    function parseUnary() {
        if (peek() && peek().type === "+") {
            consume("+");
            return parseUnary();
        }
        if (peek() && peek().type === "-") {
            consume("-");
            return -parseUnary();
        }
        return parsePostfix();
    }

    function parsePostfix() {
        let value = parsePrimary();
        while (peek() && peek().type === "%") {
            consume("%");
            value /= 100;
        }
        return value;
    }

    function parsePrimary() {
        const tok = peek();
        if (!tok) {
            throw new Error("Biểu thức không hợp lệ");
        }
        if (tok.type === "NUM") {
            consume("NUM");
            return tok.value;
        }
        if (tok.type === "(") {
            consume("(");
            const val = parseAddSub();
            consume(")");
            return val;
        }
        throw new Error("Biểu thức không hợp lệ");
    }

    const value = parseAddSub();
    if (pos < tokens.length) {
        throw new Error("Biểu thức không hợp lệ");
    }
    if (!Number.isFinite(value)) {
        throw new Error("Lỗi phép tính");
    }
    return Number(value.toPrecision(12));
}

function handleClear() {
    currentExpr = "";
    justCalculated = false;
    updateScreen("0");
}

function handleParenthesis() {
    if (justCalculated) {
        currentExpr = "";
        justCalculated = false;
    }

    const openCount = (currentExpr.match(/\(/g) || []).length;
    const closeCount = (currentExpr.match(/\)/g) || []).length;
    const lastChar = currentExpr.slice(-1);

    if (
        openCount > closeCount &&
        lastChar !== "" &&
        !OPERATORS.includes(lastChar) &&
        lastChar !== "("
    ) {
        currentExpr += ")";
    } else {
        if (lastChar !== "" && (/[0-9)%]/.test(lastChar))) {
            currentExpr += "×(";
        } else {
            currentExpr += "(";
        }
    }

    updateScreen();
}

function handleInput(value) {
    const isOperator = OPERATORS.includes(value);

    if (justCalculated) {
        if (isOperator || value === "%") {
            const prevResult = resultEl.textContent;
            currentExpr = /^-?[0-9.]+$/.test(prevResult) ? prevResult.replace("-", "−") : "";
        } else {
            currentExpr = "";
        }
        justCalculated = false;
    }

    const lastChar = currentExpr.slice(-1);

    if (value === ".") {
        const parts = currentExpr.split(/[+−×÷()]/);
        const currentNumber = parts[parts.length - 1];
        if (currentNumber.includes(".")) {
            return;
        }
        if (currentNumber === "") {
            currentExpr += "0.";
            updateScreen();
            return;
        }
    }

    if (isOperator) {
        if (currentExpr === "" && value !== "−") {
            return;
        }
        if (OPERATORS.includes(lastChar)) {
            currentExpr = currentExpr.slice(0, -1) + value;
            updateScreen();
            return;
        }
    }

    if (value === "%" && (currentExpr === "" || OPERATORS.includes(lastChar) || lastChar === "(")) {
        return;
    }

    currentExpr += value;
    updateScreen();
}

function handleCalculate() {
    if (!currentExpr) {
        return;
    }

    try {
        const result = evaluateExpression(currentExpr);
        updateScreen(String(result));
        justCalculated = true;
    } catch (error) {
        updateScreen(error.message === "Lỗi chia 0" ? "Lỗi chia 0" : "Lỗi");
        justCalculated = true;
    }
}

keypadEl.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "clear") {
        handleClear();
    } else if (action === "paren") {
        handleParenthesis();
    } else if (action === "calculate") {
        handleCalculate();
    } else if (value) {
        handleInput(value);
    }
});

document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        handleInput(key);
    } else if (key === "+") {
        handleInput("+");
    } else if (key === "-") {
        handleInput("−");
    } else if (key === "*") {
        handleInput("×");
    } else if (key === "/") {
        event.preventDefault();
        handleInput("÷");
    } else if (key === "%") {
        handleInput("%");
    } else if (key === "(" || key === ")") {
        handleParenthesis();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleCalculate();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        handleClear();
    } else if (key === "Backspace") {
        if (justCalculated) {
            handleClear();
        } else {
            currentExpr = currentExpr.slice(0, -1);
            updateScreen(currentExpr ? resultEl.textContent : "0");
        }
    }
});
