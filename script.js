/* =========================================================
   RAPIDO CALCULATOR
   COMPLETE SCRIPT.JS
   EXPENSE MANAGEMENT + DASHBOARD
   ADVANCED ANIMATIONS + SOUND EFFECTS
========================================================= */


/* =========================================================
   01. DEFAULT DATA ENTRY VALUES
========================================================= */

const DEFAULT_PETROL_PRICE = 107.75;
const DEFAULT_MILEAGE = 40;


/* =========================================================
   02. STORAGE KEYS
========================================================= */

const STORAGE_KEYS = {
    rides: "rapidoRecords",
    expenses: "rapidoExpenses"
};


/* =========================================================
   03. MAINTENANCE SETTINGS
========================================================= */

const MAINTENANCE = {

    engineOilCost: 1200,
    engineOilInterval: 4500,

    chainLubeCost: 50,
    chainLubeInterval: 500,

    chainSprocketCost: 3000,
    chainSprocketInterval: 25000

};


/* =========================================================
   04. DASHBOARD PERIOD
========================================================= */

let dashboardPeriod = "daily";


/* =========================================================
   05. SOUND ENGINE
========================================================= */

let audioContext = null;


/* =========================================================
   INITIALIZE AUDIO
========================================================= */

function initAudio() {

    if (!audioContext) {

        try {

            audioContext =
                new (
                    window.AudioContext ||
                    window.webkitAudioContext
                )();

        } catch (error) {

            audioContext = null;

        }

    }


    if (
        audioContext &&
        audioContext.state === "suspended"
    ) {

        audioContext.resume().catch(
            function () {}
        );

    }

}


/* =========================================================
   GENERIC SOUND
========================================================= */

function playSound(
    frequency = 500,
    duration = 0.08,
    type = "sine",
    volume = 0.035
) {

    initAudio();


    if (!audioContext) {

        return;

    }


    try {

        const oscillator =
            audioContext.createOscillator();

        const gain =
            audioContext.createGain();


        oscillator.type = type;

        oscillator.frequency.setValueAtTime(
            frequency,
            audioContext.currentTime
        );


        gain.gain.setValueAtTime(
            volume,
            audioContext.currentTime
        );


        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime +
            duration
        );


        oscillator.connect(gain);

        gain.connect(
            audioContext.destination
        );


        oscillator.start();

        oscillator.stop(
            audioContext.currentTime +
            duration
        );

    } catch (error) {

        /* Sound failure should never break app */

    }

}


/* =========================================================
   SAVE SOUND
========================================================= */

function playSaveSound() {

    initAudio();

    playSound(
        523.25,
        0.09,
        "sine",
        0.04
    );


    setTimeout(
        function () {

            playSound(
                659.25,
                0.12,
                "sine",
                0.04
            );

        },
        80
    );


    setTimeout(
        function () {

            playSound(
                783.99,
                0.16,
                "sine",
                0.035
            );

        },
        160
    );

}


/* =========================================================
   DELETE SOUND
========================================================= */

function playDeleteSound() {

    initAudio();

    playSound(
        350,
        0.10,
        "triangle",
        0.035
    );


    setTimeout(
        function () {

            playSound(
                220,
                0.14,
                "triangle",
                0.03
            );

        },
        90
    );

}


/* =========================================================
   ERROR SOUND
========================================================= */

function playErrorSound() {

    initAudio();

    playSound(
        180,
        0.12,
        "square",
        0.025
    );


    setTimeout(
        function () {

            playSound(
                140,
                0.12,
                "square",
                0.02
            );

        },
        100
    );

}


/* =========================================================
   CLICK SOUND
========================================================= */

function playClickSound() {

    playSound(
        700,
        0.035,
        "sine",
        0.018
    );

}


/* =========================================================
   SUCCESS SOUND
========================================================= */

function playSuccessSound() {

    initAudio();

    playSound(
        440,
        0.07,
        "sine",
        0.025
    );

    setTimeout(
        function () {

            playSound(
                554.37,
                0.07,
                "sine",
                0.025
            );

        },
        70
    );

}


/* =========================================================
   06. TOAST SYSTEM
========================================================= */

function showToast(
    message,
    type = "success"
) {

    let container =
        document.getElementById(
            "toastContainer"
        );


    if (!container) {

        container =
            document.createElement("div");

        container.id =
            "toastContainer";

        container.className =
            "toast-container";

        document.body.appendChild(
            container
        );

    }


    const toast =
        document.createElement("div");


    toast.className =
        "app-toast " +
        "toast-" +
        type;


    let icon = "✓";


    if (type === "error") {

        icon = "⚠️";

    }


    if (type === "delete") {

        icon = "🗑️";

    }


    toast.innerHTML = `

        <span class="toast-icon">
            ${icon}
        </span>

        <span class="toast-message">
            ${escapeHTML(message)}
        </span>

    `;


    container.appendChild(
        toast
    );


    requestAnimationFrame(
        function () {

            toast.classList.add(
                "toast-show"
            );

        }
    );


    setTimeout(
        function () {

            toast.classList.remove(
                "toast-show"
            );

            toast.classList.add(
                "toast-hide"
            );


            setTimeout(
                function () {

                    if (toast.parentNode) {

                        toast.parentNode.removeChild(
                            toast
                        );

                    }

                },
                350
            );

        },
        2300
    );

}


/* =========================================================
   07. SCREEN NAVIGATION
========================================================= */

function showScreen(
    screenId,
    navButton
) {

    initAudio();

    playClickSound();


    const screens =
        document.querySelectorAll(
            ".screen"
        );


    const navItems =
        document.querySelectorAll(
            ".nav-item"
        );


    screens.forEach(
        function (screen) {

            screen.classList.remove(
                "active",
                "screen-enter"
            );

        }
    );


    const selectedScreen =
        document.getElementById(
            screenId
        );


    if (selectedScreen) {

        selectedScreen.classList.add(
            "active"
        );


        void selectedScreen.offsetWidth;


        selectedScreen.classList.add(
            "screen-enter"
        );

    }


    navItems.forEach(
        function (item) {

            item.classList.remove(
                "active",
                "nav-pop"
            );

        }
    );


    if (navButton) {

        navButton.classList.add(
            "active"
        );


        void navButton.offsetWidth;


        navButton.classList.add(
            "nav-pop"
        );

    }


    updateMaintenanceScreen();


    if (
        screenId ===
        "dailyScreen"
    ) {

        displayDailyRecords();

    }


    if (
        screenId ===
        "expensesScreen"
    ) {

        displayExpenses();

    }


    if (
        screenId ===
        "dashboardScreen"
    ) {

        updateDashboard();

        animateDashboard();

        animateDashboardStats();

    }

}


/* =========================================================
   08. MAINTENANCE CALCULATION
========================================================= */

function calculateMaintenance(
    distance
) {

    distance =
        Number(distance);


    if (
        !distance ||
        distance <= 0
    ) {

        return 0;

    }


    const oilPerKm =
        MAINTENANCE.engineOilCost /
        MAINTENANCE.engineOilInterval;


    const chainLubePerKm =
        MAINTENANCE.chainLubeCost /
        MAINTENANCE.chainLubeInterval;


    const chainSprocketPerKm =
        MAINTENANCE.chainSprocketCost /
        MAINTENANCE.chainSprocketInterval;


    const maintenancePerKm =
        oilPerKm +
        chainLubePerKm +
        chainSprocketPerKm;


    return (
        distance *
        maintenancePerKm
    );

}


/* =========================================================
   09. ANIMATE RESULT VALUE
========================================================= */

function animateElement(
    element
) {

    if (!element) {

        return;

    }


    element.classList.remove(
        "value-update"
    );


    void element.offsetWidth;


    element.classList.add(
        "value-update"
    );

}


/* =========================================================
   10. MAIN CALCULATOR
========================================================= */

function calculate() {

    initAudio();


    const rides =
        Number(
            document.getElementById(
                "rides"
            ).value
        );


    const earnings =
        Number(
            document.getElementById(
                "earnings"
            ).value
        );


    const distance =
        Number(
            document.getElementById(
                "distance"
            ).value
        );


    const petrol =
        Number(
            document.getElementById(
                "petrol"
            ).value
        );


    const mileage =
        Number(
            document.getElementById(
                "mileage"
            ).value
        );


    if (
        rides <= 0 ||
        earnings < 0 ||
        distance <= 0 ||
        petrol <= 0 ||
        mileage <= 0
    ) {

        playErrorSound();

        showToast(
            "Please enter valid values.",
            "error"
        );

        return;

    }


    const petrolUsed =
        distance /
        mileage;


    const petrolCost =
        petrolUsed *
        petrol;


    const netEarnings =
        earnings -
        petrolCost;


    const earningPerKm =
        earnings /
        distance;


    const maintenanceCost =
        calculateMaintenance(
            distance
        );


    const petrolUsedElement =
        document.getElementById(
            "petrolUsed"
        );


    const petrolCostElement =
        document.getElementById(
            "petrolCost"
        );


    const netEarningsElement =
        document.getElementById(
            "netEarnings"
        );


    const earningPerKmElement =
        document.getElementById(
            "earningPerKm"
        );


    const maintenanceElement =
        document.getElementById(
            "maintenanceCost"
        );


    const maintenanceScreenElement =
        document.getElementById(
            "maintenanceScreenCost"
        );


    if (petrolUsedElement) {

        petrolUsedElement.textContent =
            petrolUsed.toFixed(2);

        animateElement(
            petrolUsedElement
        );

    }


    if (petrolCostElement) {

        petrolCostElement.textContent =
            petrolCost.toFixed(2);

        animateElement(
            petrolCostElement
        );

    }


    if (netEarningsElement) {

        netEarningsElement.textContent =
            netEarnings.toFixed(2);

        animateElement(
            netEarningsElement
        );

    }


    if (earningPerKmElement) {

        earningPerKmElement.textContent =
            earningPerKm.toFixed(2);

        animateElement(
            earningPerKmElement
        );

    }


    if (maintenanceElement) {

        maintenanceElement.textContent =
            maintenanceCost.toFixed(2);

        animateElement(
            maintenanceElement
        );

    }


    if (maintenanceScreenElement) {

        maintenanceScreenElement.textContent =
            maintenanceCost.toFixed(2);

        animateElement(
            maintenanceScreenElement
        );

    }


    playSuccessSound();

    showToast(
        "Calculation updated ✓",
        "success"
    );

}


/* =========================================================
   11. UPDATE MAINTENANCE SCREEN
========================================================= */

function updateMaintenanceScreen() {

    const display =
        document.getElementById(
            "maintenanceScreenCost"
        );


    if (!display) {

        return;

    }


    const distanceInput =
        document.getElementById(
            "distance"
        );


    const currentDistance =
        distanceInput
            ? Number(
                distanceInput.value
            )
            : 0;


    if (
        currentDistance > 0
    ) {

        const currentCost =
            calculateMaintenance(
                currentDistance
            );


        display.textContent =
            currentCost.toFixed(2);

        return;

    }


    const records =
        getRideRecords();


    let totalDistance = 0;


    records.forEach(
        function (record) {

            totalDistance +=
                Number(
                    record.distance
                ) || 0;

        }
    );


    const totalMaintenance =
        calculateMaintenance(
            totalDistance
        );


    display.textContent =
        totalMaintenance.toFixed(2);

}


/* =========================================================
   12. GET RIDE RECORDS
========================================================= */

function getRideRecords() {

    try {

        return JSON.parse(
            localStorage.getItem(
                STORAGE_KEYS.rides
            )
        ) || [];

    } catch (error) {

        return [];

    }

}


/* =========================================================
   13. SAVE RIDE RECORDS
========================================================= */

function saveRideRecords(
    records
) {

    localStorage.setItem(
        STORAGE_KEYS.rides,
        JSON.stringify(records)
    );

}


/* =========================================================
   14. GET EXPENSE RECORDS
========================================================= */

function getExpenseRecords() {

    try {

        return JSON.parse(
            localStorage.getItem(
                STORAGE_KEYS.expenses
            )
        ) || [];

    } catch (error) {

        return [];

    }

}


/* =========================================================
   15. SAVE EXPENSE RECORDS
========================================================= */

function saveExpenseRecords(
    expenses
) {

    localStorage.setItem(
        STORAGE_KEYS.expenses,
        JSON.stringify(expenses)
    );

}


/* =========================================================
   16. GET TODAY STRING
========================================================= */

function getTodayString() {

    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(
            today.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const day =
        String(
            today.getDate()
        ).padStart(
            2,
            "0"
        );


    return (
        year +
        "-" +
        month +
        "-" +
        day
    );

}


/* =========================================================
   17. FORMAT ISO DATE
========================================================= */

function formatISODateForDisplay(
    dateString
) {

    if (!dateString) {

        return "";

    }


    const parts =
        dateString.split("-");


    if (
        parts.length !== 3
    ) {

        return dateString;

    }


    return (
        parts[2] +
        "/" +
        parts[1] +
        "/" +
        parts[0]
    );

}


/* =========================================================
   18. GET ENTRY DATE
========================================================= */

function getEntryDate() {

    const input =
        document.getElementById(
            "entryDate"
        );


    if (
        input &&
        input.value
    ) {

        return formatISODateForDisplay(
            input.value
        );

    }


    return formatISODateForDisplay(
        getTodayString()
    );

}


/* =========================================================
   19. GET ENTRY ISO DATE
========================================================= */

function getEntryISODate() {

    const input =
        document.getElementById(
            "entryDate"
        );


    if (
        input &&
        input.value
    ) {

        return input.value;

    }


    return getTodayString();

}


/* =========================================================
   20. CURRENT CALCULATION
========================================================= */

function getCurrentCalculation() {

    const rides =
        Number(
            document.getElementById(
                "rides"
            ).value
        );


    const earnings =
        Number(
            document.getElementById(
                "earnings"
            ).value
        );


    const distance =
        Number(
            document.getElementById(
                "distance"
            ).value
        );


    const petrolCost =
        Number(
            document.getElementById(
                "petrolCost"
            ).textContent
        );


    const netEarnings =
        Number(
            document.getElementById(
                "netEarnings"
            ).textContent
        );


    const maintenanceCost =
        Number(
            document.getElementById(
                "maintenanceCost"
            ).textContent
        );


    return {

        id:
            Date.now() +
            Math.floor(
                Math.random() *
                1000
            ),

        date:
            getEntryDate(),

        isoDate:
            getEntryISODate(),

        rides:
            rides,

        earnings:
            earnings,

        distance:
            distance,

        petrolCost:
            petrolCost,

        maintenanceCost:
            maintenanceCost,

        netEarnings:
            netEarnings

    };

}


/* =========================================================
   21. SAVE DAILY RIDE RECORD
========================================================= */

function saveDailyRecord() {

    initAudio();


    const record =
        getCurrentCalculation();


    if (
        record.rides <= 0 ||
        record.earnings < 0 ||
        record.distance <= 0
    ) {

        playErrorSound();

        showToast(
            "First calculate a valid ride.",
            "error"
        );

        return;

    }


    const records =
        getRideRecords();


    records.push(record);


    saveRideRecords(
        records
    );


    playSaveSound();


    showToast(
        "Ride record saved successfully!",
        "success"
    );


    const saveButton =
        document.querySelector(
            ".save-btn"
        );


    if (saveButton) {

        saveButton.classList.remove(
            "save-success"
        );


        void saveButton.offsetWidth;


        saveButton.classList.add(
            "save-success"
        );

    }


    displayDailyRecords();

    updateDashboard();

    updateMaintenanceScreen();


    setTimeout(
        function () {

            resetCalculator();

        },
        250
    );

}


/* =========================================================
   22. DELETE DAILY RECORD
========================================================= */

function deleteDailyRecord(id) {

    initAudio();


    const confirmDelete =
        confirm(
            "Delete this ride record?"
        );


    if (!confirmDelete) {

        return;

    }


    const card =
        findRecordCard(
            id
        );


    if (card) {

        card.classList.add(
            "record-delete-animation"
        );

    }


    playDeleteSound();


    showToast(
        "Ride record deleted.",
        "delete"
    );


    setTimeout(
        function () {

            let records =
                getRideRecords();


            records =
                records.filter(
                    function (record) {

                        return (
                            String(
                                record.id
                            ) !==
                            String(id)
                        );

                    }
                );


            saveRideRecords(
                records
            );


            displayDailyRecords();

            updateDashboard();

            updateMaintenanceScreen();

        },
        380
    );

}


/* =========================================================
   23. FIND RECORD CARD
========================================================= */

function findRecordCard(id) {

    const cards =
        document.querySelectorAll(
            ".daily-record"
        );


    for (
        let i = 0;
        i < cards.length;
        i++
    ) {

        const button =
            cards[i].querySelector(
                ".expense-delete-btn"
            );


        if (!button) {

            continue;

        }


        const record =
            getRideRecords().find(
                function (item) {

                    return String(
                        item.id
                    ) ===
                    String(id);

                }
            );


        if (record) {

            return cards[i];

        }

    }


    return null;

}


/* =========================================================
   24. DISPLAY DAILY RECORDS
========================================================= */

function displayDailyRecords() {

    const container =
        document.getElementById(
            "dailyRecords"
        );


    if (!container) {

        return;

    }


    let records =
        getRideRecords();


    let changed = false;


    records.forEach(
        function (
            record,
            index
        ) {

            if (!record.id) {

                record.id =
                    Date.now() +
                    index +
                    Math.floor(
                        Math.random() *
                        1000
                    );

                changed = true;

            }


            if (!record.isoDate) {

                record.isoDate =
                    convertDisplayDateToISO(
                        record.date
                    );

                changed = true;

            }

        }
    );


    if (changed) {

        saveRideRecords(
            records
        );

    }


    const filterInput =
        document.getElementById(
            "dailyDateFilter"
        );


    const selectedDate =
        filterInput
            ? filterInput.value
            : "";


    let filteredRecords =
        records;


    if (selectedDate) {

        filteredRecords =
            records.filter(
                function (record) {

                    return (
                        getRecordISODate(
                            record
                        ) ===
                        selectedDate
                    );

                }
            );

    }


    let totalEarnings = 0;

    let totalKm = 0;


    filteredRecords.forEach(
        function (record) {

            totalEarnings +=
                Number(
                    record.earnings
                ) || 0;


            totalKm +=
                Number(
                    record.distance
                ) || 0;

        }
    );


    const countElement =
        document.getElementById(
            "recordCount"
        );


    const earningsElement =
        document.getElementById(
            "dailyTotalEarnings"
        );


    const kmElement =
        document.getElementById(
            "dailyTotalKm"
        );


    if (countElement) {

        countElement.textContent =
            filteredRecords.length +
            (
                filteredRecords.length === 1
                    ? " Record"
                    : " Records"
            );

    }


    if (earningsElement) {

        earningsElement.textContent =
            "₹" +
            totalEarnings.toFixed(2);

    }


    if (kmElement) {

        kmElement.textContent =
            totalKm.toFixed(1) +
            " km";

    }


    if (
        filteredRecords.length === 0
    ) {

        container.innerHTML = `

            <div class="empty-state">

                <div>📭</div>

                <h3>
                    No records found
                </h3>

                <p>
                    ${
                        selectedDate
                            ? "No ride records for this date."
                            : "Save your first ride from Calculator."
                    }
                </p>

            </div>

        `;

        return;

    }


    filteredRecords =
        filteredRecords
            .slice()
            .reverse();


    container.innerHTML = "";


    filteredRecords.forEach(
        function (
            record,
            index
        ) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "daily-record";


            card.style.setProperty(
                "--record-index",
                index
            );


            card.innerHTML = `

                <div class="daily-record-header">

                    <div class="daily-record-date">

                        📅 ${
                            record.isoDate
                                ? formatISODateForDisplay(
                                    record.isoDate
                                )
                                : record.date
                        }

                    </div>

                    <div class="daily-record-earnings">

                        ₹${Number(
                            record.earnings || 0
                        ).toFixed(2)}

                    </div>

                </div>


                <div class="daily-record-grid">

                    <div class="daily-record-stat">

                        <small>
                            🏍️ Rides
                        </small>

                        <strong>
                            ${Number(
                                record.rides || 0
                            )}
                        </strong>

                    </div>


                    <div class="daily-record-stat">

                        <small>
                            🛣️ Distance
                        </small>

                        <strong>
                            ${Number(
                                record.distance || 0
                            ).toFixed(1)}
                            km
                        </strong>

                    </div>


                    <div class="daily-record-stat">

                        <small>
                            ⛽ Petrol
                        </small>

                        <strong>
                            ₹${Number(
                                record.petrolCost || 0
                            ).toFixed(2)}
                        </strong>

                    </div>


                    <div class="daily-record-stat">

                        <small>
                            🔧 Maintenance
                        </small>

                        <strong>
                            ₹${Number(
                                record.maintenanceCost || 0
                            ).toFixed(2)}
                        </strong>

                    </div>


                    <div class="daily-record-stat">

                        <small>
                            💵 Ride Net
                        </small>

                        <strong>
                            ₹${Number(
                                record.netEarnings || 0
                            ).toFixed(2)}
                        </strong>

                    </div>

                </div>


                <button
                    class="expense-delete-btn"
                    type="button"
                >
                    🗑️ Delete Record
                </button>

            `;


            const deleteButton =
                card.querySelector(
                    ".expense-delete-btn"
                );


            deleteButton.addEventListener(
                "click",
                function () {

                    deleteDailyRecord(
                        record.id
                    );

                }
            );


            container.appendChild(
                card
            );

        }
    );


    animateRecordCards();

}


/* =========================================================
   25. RECORD CARD STAGGER ANIMATION
========================================================= */

function animateRecordCards() {

    const cards =
        document.querySelectorAll(
            ".daily-record"
        );


    cards.forEach(
        function (
            card,
            index
        ) {

            card.style.setProperty(
                "--record-index",
                index
            );


            card.classList.remove(
                "record-enter"
            );


            void card.offsetWidth;


            card.classList.add(
                "record-enter"
            );

        }
    );

}


/* =========================================================
   26. CONVERT OLD DISPLAY DATE
========================================================= */

function convertDisplayDateToISO(
    dateString
) {

    if (!dateString) {

        return "";

    }


    const parts =
        dateString.split("/");


    if (
        parts.length !== 3
    ) {

        return "";

    }


    return (
        parts[2] +
        "-" +
        String(
            parts[1]
        ).padStart(
            2,
            "0"
        ) +
        "-" +
        String(
            parts[0]
        ).padStart(
            2,
            "0"
        )
    );

}


/* =========================================================
   27. GET RECORD ISO DATE
========================================================= */

function getRecordISODate(
    record
) {

    if (
        record.isoDate
    ) {

        return record.isoDate;

    }


    return convertDisplayDateToISO(
        record.date
    );

}


/* =========================================================
   28. DAILY DATE FILTER
========================================================= */

function filterDailyRecords() {

    playClickSound();

    displayDailyRecords();

}


/* =========================================================
   29. CLEAR DAILY DATE FILTER
========================================================= */

function clearDailyDateFilter() {

    playClickSound();


    const input =
        document.getElementById(
            "dailyDateFilter"
        );


    if (input) {

        input.value = "";

    }


    displayDailyRecords();

}


/* =========================================================
   30. EXPENSE DATE
========================================================= */

function getExpenseDate() {

    const input =
        document.getElementById(
            "expenseDate"
        );


    if (
        input &&
        input.value
    ) {

        return input.value;

    }


    return getTodayString();

}


/* =========================================================
   31. SAVE EXPENSE
========================================================= */

function saveExpense() {

    initAudio();


    const date =
        getExpenseDate();


    const descriptionInput =
        document.getElementById(
            "expenseDescription"
        );


    const amountInput =
        document.getElementById(
            "expenseAmount"
        );


    const description =
        descriptionInput
            ? descriptionInput.value.trim()
            : "";


    const amount =
        amountInput
            ? Number(
                amountInput.value
            )
            : 0;


    if (!date) {

        playErrorSound();

        showToast(
            "Please select an expense date.",
            "error"
        );

        return;

    }


    if (!description) {

        playErrorSound();

        showToast(
            "Please enter an expense description.",
            "error"
        );


        if (descriptionInput) {

            descriptionInput.focus();

        }


        return;

    }


    if (
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        playErrorSound();

        showToast(
            "Please enter a valid expense amount.",
            "error"
        );


        if (amountInput) {

            amountInput.focus();

        }


        return;

    }


    const expenses =
        getExpenseRecords();


    const expense = {

        id:
            Date.now() +
            Math.floor(
                Math.random() *
                1000
            ),

        date:
            date,

        description:
            description,

        amount:
            amount

    };


    expenses.push(
        expense
    );


    saveExpenseRecords(
        expenses
    );


    playSaveSound();


    showToast(
        "Expense saved successfully!",
        "success"
    );


    displayExpenses();

    updateDashboard();


    resetExpenseForm();

}


/* =========================================================
   32. DELETE EXPENSE
========================================================= */

function deleteExpense(
    id
) {

    initAudio();


    const confirmDelete =
        confirm(
            "Delete this expense?"
        );


    if (!confirmDelete) {

        return;

    }


    const card =
        findExpenseCard(
            id
        );


    if (card) {

        card.classList.add(
            "record-delete-animation"
        );

    }


    playDeleteSound();


    showToast(
        "Expense deleted.",
        "delete"
    );


    setTimeout(
        function () {

            let expenses =
                getExpenseRecords();


            expenses =
                expenses.filter(
                    function (
                        expense
                    ) {

                        return (
                            String(
                                expense.id
                            ) !==
                            String(id)
                        );

                    }
                );


            saveExpenseRecords(
                expenses
            );


            displayExpenses();

            updateDashboard();

        },
        380
    );

}


/* =========================================================
   33. FIND EXPENSE CARD
========================================================= */

function findExpenseCard(
    id
) {

    const cards =
        document.querySelectorAll(
            ".expense-record"
        );


    const expenses =
        getExpenseRecords();


    const index =
        expenses.findIndex(
            function (expense) {

                return (
                    String(
                        expense.id
                    ) ===
                    String(id)
                );

            }
        );


    if (
        index < 0
    ) {

        return null;

    }


    const matchingExpense =
        expenses[index];


    for (
        let i = 0;
        i < cards.length;
        i++
    ) {

        const text =
            cards[i].textContent;


        if (
            text.includes(
                String(
                    matchingExpense.description
                )
            )
        ) {

            return cards[i];

        }

    }


    return null;

}


/* =========================================================
   34. DISPLAY EXPENSES
========================================================= */

function displayExpenses() {

    const container =
        document.getElementById(
            "expenseRecords"
        );


    if (!container) {

        return;

    }


    const expenses =
        getExpenseRecords();


    const filterInput =
        document.getElementById(
            "expenseDateFilter"
        );


    const selectedDate =
        filterInput
            ? filterInput.value
            : "";


    let filteredExpenses =
        expenses;


    if (selectedDate) {

        filteredExpenses =
            expenses.filter(
                function (
                    expense
                ) {

                    return (
                        expense.date ===
                        selectedDate
                    );

                }
            );

    }


    const totalAllExpenses =
        expenses.reduce(
            function (
                total,
                expense
            ) {

                return (
                    total +
                    (
                        Number(
                            expense.amount
                        ) || 0
                    )
                );

            },
            0
        );


    const totalSelectedExpenses =
        filteredExpenses.reduce(
            function (
                total,
                expense
            ) {

                return (
                    total +
                    (
                        Number(
                            expense.amount
                        ) || 0
                    )
                );

            },
            0
        );


    const totalElement =
        document.getElementById(
            "totalExpenses"
        );


    const selectedElement =
        document.getElementById(
            "selectedDateExpenses"
        );


    const countElement =
        document.getElementById(
            "expenseCount"
        );


    if (totalElement) {

        totalElement.textContent =
            totalAllExpenses.toFixed(2);

    }


    if (selectedElement) {

        selectedElement.textContent =
            totalSelectedExpenses.toFixed(2);

    }


    if (countElement) {

        countElement.textContent =
            filteredExpenses.length +
            (
                filteredExpenses.length === 1
                    ? " Expense"
                    : " Expenses"
            );

    }


    if (
        filteredExpenses.length === 0
    ) {

        container.innerHTML = `

            <div class="empty-state">

                <div>💸</div>

                <h3>
                    No expenses found
                </h3>

                <p>
                    ${
                        selectedDate
                            ? "No expenses for this date."
                            : "Add your first expense above."
                    }
                </p>

            </div>

        `;

        return;

    }


    filteredExpenses =
        filteredExpenses
            .slice()
            .reverse();


    container.innerHTML = "";


    filteredExpenses.forEach(
        function (
            expense,
            index
        ) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "expense-record";


            card.style.setProperty(
                "--record-index",
                index
            );


            card.innerHTML = `

                <div class="expense-record-header">

                    <div class="expense-description">

                        ${escapeHTML(
                            expense.description
                        )}

                    </div>

                    <div class="expense-amount">

                        -₹${Number(
                            expense.amount || 0
                        ).toFixed(2)}

                    </div>

                </div>


                <div class="expense-record-date">

                    📅 ${
                        formatISODateForDisplay(
                            expense.date
                        )
                    }

                </div>


                <button
                    class="expense-delete-btn"
                    type="button"
                >

                    🗑️ Delete Expense

                </button>

            `;


            const deleteButton =
                card.querySelector(
                    ".expense-delete-btn"
                );


            deleteButton.addEventListener(
                "click",
                function () {

                    deleteExpense(
                        expense.id
                    );

                }
            );


            container.appendChild(
                card
            );

        }
    );


    animateExpenseCards();

}


/* =========================================================
   35. EXPENSE CARD ANIMATION
========================================================= */

function animateExpenseCards() {

    const cards =
        document.querySelectorAll(
            ".expense-record"
        );


    cards.forEach(
        function (
            card,
            index
        ) {

            card.style.setProperty(
                "--record-index",
                index
            );


            card.classList.remove(
                "record-enter"
            );


            void card.offsetWidth;


            card.classList.add(
                "record-enter"
            );

        }
    );

}


/* =========================================================
   36. EXPENSE FILTER
========================================================= */

function filterExpenses() {

    playClickSound();

    displayExpenses();

}


/* =========================================================
   37. CLEAR EXPENSE FILTER
========================================================= */

function clearExpenseDateFilter() {

    playClickSound();


    const input =
        document.getElementById(
            "expenseDateFilter"
        );


    if (input) {

        input.value = "";

    }


    displayExpenses();

}


/* =========================================================
   38. RESET EXPENSE FORM
========================================================= */

function resetExpenseForm() {

    const description =
        document.getElementById(
            "expenseDescription"
        );


    const amount =
        document.getElementById(
            "expenseAmount"
        );


    if (description) {

        description.value = "";

    }


    if (amount) {

        amount.value = "";

    }


    const date =
        document.getElementById(
            "expenseDate"
        );


    if (date) {

        date.value =
            getTodayString();

    }

}


/* =========================================================
   39. ESCAPE HTML
========================================================= */

function escapeHTML(
    value
) {

    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================================
   40. DASHBOARD SELECTED DATE
========================================================= */

function getSelectedDate() {

    const input =
        document.getElementById(
            "dashboardDate"
        );


    const value =
        input
            ? input.value
            : "";


    if (value) {

        const parts =
            value.split("-");


        return new Date(
            Number(
                parts[0]
            ),
            Number(
                parts[1]
            ) - 1,
            Number(
                parts[2]
            )
        );

    }


    const today =
        new Date();


    return new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

}


/* =========================================================
   41. START OF DAY
========================================================= */

function startOfDay(
    date
) {

    if (!date) {

        return null;

    }


    return new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

}


/* =========================================================
   42. SAME DATE
========================================================= */

function isSameDate(
    date1,
    date2
) {

    if (
        !date1 ||
        !date2
    ) {

        return false;

    }


    return (
        date1.getFullYear() ===
        date2.getFullYear() &&

        date1.getMonth() ===
        date2.getMonth() &&

        date1.getDate() ===
        date2.getDate()
    );

}


/* =========================================================
   43. GET WEEK RANGE
========================================================= */

function getWeekRange(
    selectedDate
) {

    const date =
        startOfDay(
            selectedDate
        );


    const day =
        date.getDay();


    const difference =
        day === 0
            ? -6
            : 1 - day;


    const start =
        new Date(date);


    start.setDate(
        date.getDate() +
        difference
    );


    const end =
        new Date(start);


    end.setDate(
        start.getDate() +
        6
    );


    return {

        start:
            start,

        end:
            end

    };

}


/* =========================================================
   44. PARSE RIDE RECORD DATE
========================================================= */

function parseRecordDate(
    record
) {

    const iso =
        getRecordISODate(
            record
        );


    if (!iso) {

        return null;

    }


    const parts =
        iso.split("-");


    if (
        parts.length !== 3
    ) {

        return null;

    }


    const date =
        new Date(
            Number(
                parts[0]
            ),
            Number(
                parts[1]
            ) - 1,
            Number(
                parts[2]
            )
        );


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return null;

    }


    return startOfDay(
        date
    );

}


/* =========================================================
   45. CHECK RIDE PERIOD
========================================================= */

function recordMatchesPeriod(
    recordDate,
    selectedDate
) {

    if (
        !recordDate ||
        !selectedDate
    ) {

        return false;

    }


    recordDate =
        startOfDay(
            recordDate
        );


    selectedDate =
        startOfDay(
            selectedDate
        );


    if (
        dashboardPeriod ===
        "daily"
    ) {

        return isSameDate(
            recordDate,
            selectedDate
        );

    }


    if (
        dashboardPeriod ===
        "weekly"
    ) {

        const week =
            getWeekRange(
                selectedDate
            );


        return (
            recordDate >=
                week.start &&
            recordDate <=
                week.end
        );

    }


    if (
        dashboardPeriod ===
        "monthly"
    ) {

        return (
            recordDate.getFullYear() ===
            selectedDate.getFullYear() &&

            recordDate.getMonth() ===
            selectedDate.getMonth()
        );

    }


    return false;

}


/* =========================================================
   46. CHECK EXPENSE PERIOD
========================================================= */

function expenseMatchesPeriod(
    expenseDate,
    selectedDate
) {

    if (
        !expenseDate ||
        !selectedDate
    ) {

        return false;

    }


    const parts =
        expenseDate.split("-");


    if (
        parts.length !== 3
    ) {

        return false;

    }


    const date =
        new Date(
            Number(
                parts[0]
            ),
            Number(
                parts[1]
            ) - 1,
            Number(
                parts[2]
            )
        );


    return recordMatchesPeriod(
        date,
        selectedDate
    );

}


/* =========================================================
   47. ANIMATE NUMBER
========================================================= */

function animateNumber(
    element,
    target,
    duration = 650
) {

    if (!element) {

        return;

    }


    target =
        Number(target) || 0;


    const reduceMotion =
        window.matchMedia &&
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (reduceMotion) {

        element.textContent =
            target.toFixed(2);

        return;

    }


    const startValue =
        Number(
            element.dataset.numberValue ||
            0
        );


    const startTime =
        performance.now();


    function update(
        currentTime
    ) {

        const progress =
            Math.min(
                (
                    currentTime -
                    startTime
                ) /
                duration,
                1
            );


        const eased =
            1 -
            Math.pow(
                1 - progress,
                3
            );


        const current =
            startValue +
            (
                target -
                startValue
            ) *
            eased;


        element.textContent =
            current.toFixed(2);


        if (
            progress < 1
        ) {

            requestAnimationFrame(
                update
            );

        } else {

            element.dataset.numberValue =
                target;

            element.textContent =
                target.toFixed(2);

        }

    }


    requestAnimationFrame(
        update
    );

}


/* =========================================================
   48. UPDATE DASHBOARD
========================================================= */

function updateDashboard() {

    const records =
        getRideRecords();


    const expenses =
        getExpenseRecords();


    const selectedDate =
        getSelectedDate();


    const filteredRecords =
        records.filter(
            function (
                record
            ) {

                const recordDate =
                    parseRecordDate(
                        record
                    );


                return recordMatchesPeriod(
                    recordDate,
                    selectedDate
                );

            }
        );


    const filteredExpenses =
        expenses.filter(
            function (
                expense
            ) {

                return expenseMatchesPeriod(
                    expense.date,
                    selectedDate
                );

            }
        );


    let totalEarnings = 0;

    let totalPetrol = 0;

    let totalMaintenance = 0;

    let totalKm = 0;


    filteredRecords.forEach(
        function (
            record
        ) {

            totalEarnings +=
                Number(
                    record.earnings
                ) || 0;


            totalPetrol +=
                Number(
                    record.petrolCost
                ) || 0;


            totalMaintenance +=
                Number(
                    record.maintenanceCost
                ) || 0;


            totalKm +=
                Number(
                    record.distance
                ) || 0;

        }
    );


    let totalOtherExpenses = 0;


    filteredExpenses.forEach(
        function (
            expense
        ) {

            totalOtherExpenses +=
                Number(
                    expense.amount
                ) || 0;

        }
    );


    const totalExpenses =
        totalPetrol +
        totalMaintenance +
        totalOtherExpenses;


    const finalNetEarnings =
        totalEarnings -
        totalExpenses;


    const averagePerKm =
        totalKm > 0
            ? totalEarnings /
                totalKm
            : 0;


    const periodTitle =
        document.getElementById(
            "dashboardPeriodTitle"
        );


    const periodDate =
        document.getElementById(
            "dashboardPeriodDate"
        );


    if (
        dashboardPeriod ===
        "daily"
    ) {

        if (periodTitle) {

            periodTitle.textContent =
                "Daily Summary";

        }


        if (periodDate) {

            periodDate.textContent =
                formatDateForDisplay(
                    selectedDate
                );

        }

    }


    if (
        dashboardPeriod ===
        "weekly"
    ) {

        const week =
            getWeekRange(
                selectedDate
            );


        if (periodTitle) {

            periodTitle.textContent =
                "Weekly Summary";

        }


        if (periodDate) {

            periodDate.textContent =
                formatDateForDisplay(
                    week.start
                ) +
                " - " +
                formatDateForDisplay(
                    week.end
                );

        }

    }


    if (
        dashboardPeriod ===
        "monthly"
    ) {

        if (periodTitle) {

            periodTitle.textContent =
                "Monthly Summary";

        }


        if (periodDate) {

            periodDate.textContent =
                selectedDate.toLocaleDateString(
                    "en-IN",
                    {
                        month:
                            "long",

                        year:
                            "numeric"
                    }
                );

        }

    }


    const earningsElement =
        document.getElementById(
            "dashboardEarnings"
        );


    const petrolElement =
        document.getElementById(
            "dashboardPetrol"
        );


    const maintenanceElement =
        document.getElementById(
            "dashboardMaintenance"
        );


    const expensesElement =
        document.getElementById(
            "dashboardExpenses"
        );


    const totalExpensesElement =
        document.getElementById(
            "dashboardTotalExpenses"
        );


    const kmElement =
        document.getElementById(
            "dashboardKm"
        );


    const profitElement =
        document.getElementById(
            "dashboardProfit"
        );


    const perKmElement =
        document.getElementById(
            "dashboardPerKm"
        );


    animateNumber(
        earningsElement,
        totalEarnings
    );


    animateNumber(
        petrolElement,
        totalPetrol
    );


    animateNumber(
        maintenanceElement,
        totalMaintenance
    );


    animateNumber(
        expensesElement,
        totalOtherExpenses
    );


    animateNumber(
        totalExpensesElement,
        totalExpenses
    );


    animateNumber(
        kmElement,
        totalKm
    );


    animateNumber(
        profitElement,
        finalNetEarnings
    );


    animateNumber(
        perKmElement,
        averagePerKm
    );


    const circle =
        document.querySelector(
            ".dashboard-circle"
        );


    if (circle) {

        circle.classList.remove(
            "negative-profit"
        );


        if (
            finalNetEarnings < 0
        ) {

            circle.classList.add(
                "negative-profit"
            );

        }

    }


    animateDashboardStats();

}


/* =========================================================
   49. DASHBOARD STAT ANIMATION
========================================================= */

function animateDashboardStats() {

    const stats =
        document.querySelectorAll(
            ".dashboard-stat"
        );


    stats.forEach(
        function (
            stat,
            index
        ) {

            stat.style.setProperty(
                "--stat-index",
                index
            );


            stat.classList.remove(
                "dashboard-stat-enter"
            );


            void stat.offsetWidth;


            stat.classList.add(
                "dashboard-stat-enter"
            );

        }
    );

}


/* =========================================================
   50. SET DASHBOARD PERIOD
========================================================= */

function setDashboardPeriod(
    period
) {

    playClickSound();


    dashboardPeriod =
        period;


    document.querySelectorAll(
        ".period-btn"
    ).forEach(
        function (
            button
        ) {

            button.classList.remove(
                "active"
            );

        }
    );


    const buttonMap = {

        daily:
            "dailyFilterBtn",

        weekly:
            "weeklyFilterBtn",

        monthly:
            "monthlyFilterBtn"

    };


    const activeButton =
        document.getElementById(
            buttonMap[
                period
            ]
        );


    if (activeButton) {

        activeButton.classList.add(
            "active"
        );


        activeButton.classList.add(
            "period-switch"
        );


        setTimeout(
            function () {

                activeButton.classList.remove(
                    "period-switch"
                );

            },
            400
        );

    }


    updateDashboard();

    animateDashboard();

}


/* =========================================================
   51. FORMAT DATE FOR DASHBOARD
========================================================= */

function formatDateForDisplay(
    date
) {

    if (!date) {

        return "";

    }


    return date.toLocaleDateString(
        "en-IN",
        {
            day:
                "2-digit",

            month:
                "short",

            year:
                "numeric"
        }
    );

}


/* =========================================================
   52. DASHBOARD CIRCLE ANIMATION
========================================================= */

function animateDashboard() {

    const circle =
        document.querySelector(
            ".dashboard-circle"
        );


    if (!circle) {

        return;

    }


    circle.classList.remove(
        "dashboard-animate"
    );


    void circle.offsetWidth;


    circle.classList.add(
        "dashboard-animate"
    );

}


/* =========================================================
   53. RESET CALCULATOR
========================================================= */

function resetCalculator() {

    const rides =
        document.getElementById(
            "rides"
        );


    const earnings =
        document.getElementById(
            "earnings"
        );


    const distance =
        document.getElementById(
            "distance"
        );


    const petrol =
        document.getElementById(
            "petrol"
        );


    const mileage =
        document.getElementById(
            "mileage"
        );


    if (rides) {

        rides.value = "";

    }


    if (earnings) {

        earnings.value = "";

    }


    if (distance) {

        distance.value = "";

    }


    if (petrol) {

        petrol.value =
            DEFAULT_PETROL_PRICE;

    }


    if (mileage) {

        mileage.value =
            DEFAULT_MILEAGE;

    }


    const petrolUsed =
        document.getElementById(
            "petrolUsed"
        );


    const petrolCost =
        document.getElementById(
            "petrolCost"
        );


    const netEarnings =
        document.getElementById(
            "netEarnings"
        );


    const earningPerKm =
        document.getElementById(
            "earningPerKm"
        );


    const maintenanceCost =
        document.getElementById(
            "maintenanceCost"
        );


    if (petrolUsed) {

        petrolUsed.textContent =
            "0";

    }


    if (petrolCost) {

        petrolCost.textContent =
            "0";

    }


    if (netEarnings) {

        netEarnings.textContent =
            "0";

    }


    if (earningPerKm) {

        earningPerKm.textContent =
            "0";

    }


    if (maintenanceCost) {

        maintenanceCost.textContent =
            "0.00";

    }


    playClickSound();


    updateMaintenanceScreen();

}


/* =========================================================
   54. SET DEFAULT DATES
========================================================= */

function setDefaultDates() {

    const today =
        getTodayString();


    const entryDate =
        document.getElementById(
            "entryDate"
        );


    const dashboardDate =
        document.getElementById(
            "dashboardDate"
        );


    const expenseDate =
        document.getElementById(
            "expenseDate"
        );


    if (entryDate) {

        entryDate.value =
            today;

    }


    if (dashboardDate) {

        dashboardDate.value =
            today;

    }


    if (expenseDate) {

        expenseDate.value =
            today;

    }

}


/* =========================================================
   55. DEFAULT DATA VALUES
========================================================= */

function setDefaultDataValues() {

    const petrolInput =
        document.getElementById(
            "petrol"
        );


    const mileageInput =
        document.getElementById(
            "mileage"
        );


    if (petrolInput) {

        petrolInput.value =
            DEFAULT_PETROL_PRICE;

    }


    if (mileageInput) {

        mileageInput.value =
            DEFAULT_MILEAGE;

    }

}


/* =========================================================
   56. ENTER KEY NAVIGATION
========================================================= */

function setupEnterNavigation() {

    const fields = [

        document.getElementById(
            "entryDate"
        ),

        document.getElementById(
            "rides"
        ),

        document.getElementById(
            "earnings"
        ),

        document.getElementById(
            "distance"
        ),

        document.getElementById(
            "petrol"
        ),

        document.getElementById(
            "mileage"
        )

    ];


    fields.forEach(
        function (
            field,
            index
        ) {

            if (!field) {

                return;

            }


            field.addEventListener(
                "keydown",
                function (
                    event
                ) {

                    if (
                        event.key !==
                        "Enter"
                    ) {

                        return;

                    }


                    event.preventDefault();


                    playClickSound();


                    if (
                        index ===
                        fields.length - 1
                    ) {

                        calculate();

                        return;

                    }


                    const nextField =
                        fields[
                            index + 1
                        ];


                    if (nextField) {

                        nextField.focus();


                        nextField.classList.add(
                            "input-next"
                        );


                        setTimeout(
                            function () {

                                nextField.classList.remove(
                                    "input-next"
                                );

                            },
                            350
                        );

                    }

                }
            );

        }
    );

}


/* =========================================================
   57. EXPENSE ENTER NAVIGATION
========================================================= */

function setupExpenseEnterNavigation() {

    const fields = [

        document.getElementById(
            "expenseDate"
        ),

        document.getElementById(
            "expenseDescription"
        ),

        document.getElementById(
            "expenseAmount"
        )

    ];


    fields.forEach(
        function (
            field,
            index
        ) {

            if (!field) {

                return;

            }


            field.addEventListener(
                "keydown",
                function (
                    event
                ) {

                    if (
                        event.key !==
                        "Enter"
                    ) {

                        return;

                    }


                    event.preventDefault();


                    playClickSound();


                    if (
                        index ===
                        fields.length - 1
                    ) {

                        saveExpense();

                        return;

                    }


                    const nextField =
                        fields[
                            index + 1
                        ];


                    if (nextField) {

                        nextField.focus();


                        nextField.classList.add(
                            "input-next"
                        );


                        setTimeout(
                            function () {

                                nextField.classList.remove(
                                    "input-next"
                                );

                            },
                            350
                        );

                    }

                }
            );

        }
    );

}


/* =========================================================
   58. GLOBAL BUTTON SOUND
========================================================= */

function setupButtonSounds() {

    document.addEventListener(
        "click",
        function (
            event
        ) {

            const button =
                event.target.closest(
                    "button"
                );


            if (!button) {

                return;

            }


            if (
                button.classList.contains(
                    "expense-delete-btn"
                ) ||
                button.classList.contains(
                    "save-btn"
                )
            ) {

                return;

            }


            playClickSound();

        }
    );

}


/* =========================================================
   59. INPUT FOCUS ANIMATION
========================================================= */

function setupInputAnimations() {

    const inputs =
        document.querySelectorAll(
            "input"
        );


    inputs.forEach(
        function (
            input
        ) {

            input.addEventListener(
                "focus",
                function () {

                    this.classList.add(
                        "input-focus-animation"
                    );

                }
            );


            input.addEventListener(
                "blur",
                function () {

                    this.classList.remove(
                        "input-focus-animation"
                    );

                }
            );

        }
    );

}


/* =========================================================
   60. CARD HOVER / TOUCH ANIMATION
========================================================= */

function setupCardAnimations() {

    const cards =
        document.querySelectorAll(
            ".card, " +
            ".result-card, " +
            ".maintenance-card, " +
            ".daily-filter, " +
            ".dashboard-filter, " +
            ".average-card"
        );


    cards.forEach(
        function (
            card
        ) {

            card.addEventListener(
                "mouseenter",
                function () {

                    this.classList.add(
                        "card-hover"
                    );

                }
            );


            card.addEventListener(
                "mouseleave",
                function () {

                    this.classList.remove(
                        "card-hover"
                    );

                }
            );

        }
    );

}


/* =========================================================
   61. APP START
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        /* =========================
           DATES
        ========================= */

        setDefaultDates();


        /* =========================
           DEFAULT PETROL + MILEAGE
        ========================= */

        setDefaultDataValues();


        /* =========================
           RIDE RECORDS
        ========================= */

        displayDailyRecords();


        /* =========================
           EXPENSES
        ========================= */

        displayExpenses();


        /* =========================
           DASHBOARD
        ========================= */

        updateDashboard();


        /* =========================
           MAINTENANCE
        ========================= */

        updateMaintenanceScreen();


        /* =========================
           KEYBOARD NAVIGATION
        ========================= */

        setupEnterNavigation();

        setupExpenseEnterNavigation();


        /* =========================
           BUTTON SOUNDS
        ========================= */

        setupButtonSounds();


        /* =========================
           INPUT ANIMATIONS
        ========================= */

        setupInputAnimations();


        /* =========================
           CARD ANIMATIONS
        ========================= */

        setupCardAnimations();


        /* =========================
           INITIAL SCREEN ANIMATION
        ========================= */

        setTimeout(
            function () {

                const activeScreen =
                    document.querySelector(
                        ".screen.active"
                    );


                if (activeScreen) {

                    activeScreen.classList.add(
                        "screen-enter"
                    );

                }

            },
            80
        );

    }
);