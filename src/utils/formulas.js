// src/utils/formulas.js

// 1. DEFAULT SETTINGS (Updated from screenshots)
const defaultSettings = {
    casement: {
        frame: {
            horizontal: { welding: 0, tolerance: 0 },
            vertical:   { welding: 0, tolerance: 0 }
        },
        sash: {
            horizontal: { welding: 4, tolerance: 41.5 },
            vertical:   { welding: 4, tolerance: 28 }
        }
    },
    sliding_doors: {
        frame: {
            horizontal: { welding: 0, tolerance: 0 },
            vertical:   { welding: 0, tolerance: 0 }
        },
        sash: {
            horizontal: { welding: 0, tolerance: 0 },
            vertical:   { welding: 0, tolerance: 0 }
        }
    },
    sliding_windows: {
        frame: {
            horizontal: { welding: 0, tolerance: 0 },
            vertical:   { welding: 0, tolerance: 0 }
        },
        sash: {
            horizontal: { welding: 4, tolerance: 20 },
            vertical:   { welding: 4, tolerance: 104 }
        }
    }
};

export const getSettings = () => {
    const saved = localStorage.getItem('lotus_cutting_settings');
    if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.casement?.frame?.horizontal) return defaultSettings;
        return parsed;
    }
    return defaultSettings;
};

export const saveSettings = (newSettings) => {
    localStorage.setItem('lotus_cutting_settings', JSON.stringify(newSettings));
};

export const calculateCuttings = (type, subtype, config, widthStr, heightStr) => {
    const enteredWidth = parseFloat(widthStr);
    const enteredHeight = parseFloat(heightStr);
    let list = [];

    if (isNaN(enteredWidth) || isNaN(enteredHeight)) return [];

    // LOAD SETTINGS
    const allSettings = getSettings();
    let sys = null;

    if (type === 'casement') {
        sys = allSettings.casement;
    } else if (type === 'sliding') {
        sys = subtype === 'doors' ? allSettings.sliding_doors : allSettings.sliding_windows;
    }
    if (!sys) sys = defaultSettings.sliding_doors;

    // --- EXTRACT PRECISE VALUES ---
    // Frame
    const fH_Weld = parseFloat(sys.frame.horizontal.welding);
    const fH_Tol  = parseFloat(sys.frame.horizontal.tolerance);
    const fV_Weld = parseFloat(sys.frame.vertical.welding);
    const fV_Tol  = parseFloat(sys.frame.vertical.tolerance);

    // Sash
    const sH_Weld = parseFloat(sys.sash.horizontal.welding);
    const sH_Tol  = parseFloat(sys.sash.horizontal.tolerance);
    const sV_Weld = parseFloat(sys.sash.vertical.welding);
    const sV_Tol  = parseFloat(sys.sash.vertical.tolerance);

    // ==========================================
    // CASEMENT SYSTEM
    // ==========================================
    if (type === 'casement') {
        const frameHorizCut = enteredWidth + fH_Weld - fH_Tol;
        const frameVertCut = enteredHeight + fV_Weld - fV_Tol;

        if (subtype === 'doors') {
            if (config === 'single') {
                list.push({ part: 'Frame Horizontal (Top)', qty: 1, cut: frameHorizCut, detail: 'Frame Profile' });
                list.push({ part: 'Frame Vertical', qty: 2, cut: frameVertCut, detail: 'Frame Profile' });

                const sashHorizCut = frameHorizCut + sH_Weld - sH_Tol;
                const sashVertCut = frameVertCut + sV_Weld - sV_Tol;

                list.push({ part: 'Sash Horizontal', qty: 2, cut: sashHorizCut, detail: 'Sash Profile' });
                list.push({ part: 'Sash Vertical', qty: 2, cut: sashVertCut, detail: 'Sash Profile' });
            }
            else if (config === 'double') {
                list.push({ part: 'Frame Horizontal (Top)', qty: 1, cut: frameHorizCut, detail: 'Frame Profile' });
                list.push({ part: 'Frame Vertical', qty: 2, cut: frameVertCut, detail: 'Frame Profile' });

                const sashHorizCut = (frameHorizCut / 2) + sH_Weld - sH_Tol;
                const sashVertCut = frameVertCut + sV_Weld - sV_Tol;

                list.push({ part: 'Sash Horizontal', qty: 4, cut: sashHorizCut, detail: 'Sash Profile' });
                list.push({ part: 'Sash Vertical', qty: 4, cut: sashVertCut, detail: 'Sash Profile' });
            }
        } else {
            list.push({ part: 'No Cutting List', qty: 0, cut: 0, detail: 'Pending' });
        }
    }

        // ==========================================
        // SLIDING SYSTEM
    // ==========================================
    else if (type === 'sliding') {
        const frameHorizCut = enteredWidth + fH_Weld - fH_Tol;
        const frameVertCut = enteredHeight + fV_Weld - fV_Tol;

        list.push({ part: 'Frame Horizontal', qty: 2, cut: frameHorizCut, detail: 'Sliding Frame' });
        list.push({ part: 'Frame Vertical', qty: 2, cut: frameVertCut, detail: 'Sliding Frame' });

        const sashVertCut = frameVertCut + sV_Weld - sV_Tol;

        let sashHorizCut = 0;
        let sashVertQty = 0;
        let sashHorizQty = 0;

        if (config === '2sash') {
            sashVertQty = 4; sashHorizQty = 4;
            sashHorizCut = (frameHorizCut / 2) + sH_Weld - sH_Tol;
        }
        else if (config === '3sash') {
            sashVertQty = 6; sashHorizQty = 6;
            sashHorizCut = (frameHorizCut / 3) + sH_Weld - sH_Tol;
        }
        else if (config === '4sash') {
            sashVertQty = 8; sashHorizQty = 8;
            sashHorizCut = (frameHorizCut / 4) + sH_Weld - sH_Tol;
        }

        if (sashVertQty > 0) {
            list.push({ part: 'Sash Vertical', qty: sashVertQty, cut: sashVertCut, detail: 'Sliding Sash' });
            list.push({ part: 'Sash Horizontal', qty: sashHorizQty, cut: sashHorizCut, detail: 'Sliding Sash' });
        }
    }

    return list.map(item => ({ ...item, cut: parseFloat(item.cut.toFixed(1)) }));
};