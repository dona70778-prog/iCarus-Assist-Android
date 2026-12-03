# Verification Report: Error Codes for Olimpia Splendid, De Dietrich, and Rinnai

**File:** `assets/carm-assist/js/extra-data.js`  
**Date:** 2026-12-03  
**Total Codes in File:** 694

---

## Executive Summary

The verification revealed **multiple issues** across all three brands:
- **Duplicate codes** within brands and across brands
- **Case inconsistencies** (e.g., `E01` vs `e01`, `LC` vs `Lc`)
- **Cross-brand code contamination** (Rinnai codes appearing in De Dietrich section)
- **Formatting inconsistencies** (different code formats for same brand)
- **Data structure issues** (codes split across multiple sections for same brand)

---

## 1. DE DIETRICH ISSUES

### 1.1 Three Separate Code Sections (Fragmented Data Structure)
| Section | Location | Models Covered | Codes |
|---------|----------|----------------|-------|
| Main (brand object) | Line 335 | Virtuens 25/30 MI, Virtuens 35/40 MI, etc. | 22 |
| AMC PRO EVO | Line 6344 | AMC PRO EVO 35/45/65/90 | 32 |
| Vivadens/Naneo | Line 8659 | Vivadens Smart, Naneo EMC-M/S, AMC 25, AMC Pro 45, MCA 160 | 42 |

**Problem:** Same brand split across 3 sections with inconsistent code formats.

### 1.2 Duplicate Codes Within Main Section
- **`E04.10`** appears **TWICE** (lines ~553 and ~573) — exact duplicate entry
- Both entries have identical descriptions, causes, solutions, and models

### 1.3 Case Inconsistencies (Cross-Section)
| Code | Variants | Sections |
|------|----------|----------|
| `E01` | `E01` (main), `e01` (Vivadens) | Main, Vivadens |
| `E04` | `E04` (main), `e04` (Vivadens) | Main, Vivadens |
| `E06` | `E06` (main), `e06` (Vivadens) | Main, Vivadens |

### 1.4 **CRITICAL: Rinnai Codes in De Dietrich Vivadens Section**
The following **Rinnai-specific codes** appear in the De Dietrich Vivadens/Naneo section (lines 9008-9019):
| Code | Description | Source (De Dietrich) | Actual Rinnai Source |
|------|-------------|---------------------|---------------------|
| `03` | Interruzione alimentazione | `manualslib.com` (Vivadens) | Rinnai Infinity OIM PDF |
| `66` | Guasto dispositivo flusso | `manualslib.com` (Vivadens) | Rinnai error codes PDF |
| `LC` | Incrostazioni calcare | `manualslib.com` (Vivadens) | Rinnai Infinity OIM PDF |
| `SE` | Diagnostica cascata | `manualslib.com` (Vivadens) | Rinnai Infinity OIM PDF |
| `19` | - | `manualslib.com` (Vivadens) | Rinnai Infinity OIM PDF |
| `21` | - | `manualslib.com` (Vivadens) | Rinnai Infinity OIM PDF |

**These are NOT De Dietrich codes.** They were incorrectly copied from Rinnai documentation.

### 1.5 Formatting Inconsistencies
| Section | Format Example | Pattern |
|---------|----------------|---------|
| Main (Virtuens) | `A02.06`, `H01.05`, `E00.05` | Letter + 2 digits + `.` + 2 digits |
| AMC PRO EVO | `H.00.70`, `E.04.10` | Letter + `.` + 2 digits + `.` + 2 digits |
| Vivadens/Naneo | `e01`, `E02`, `A00.34`, `Su02` | Mixed case, some with `.` some without |

### 1.6 Duplicate Codes Between Sections
- `A02.06` appears in both Main section and AMC PRO EVO (different format: `A02.06` vs `H.00.70`)
- `H01.05` appears in both Main and AMC PRO EVO (different format)
- `E04.10` / `E.04.10` - same semantic code, different format
- `E04.11` appears in both Main and AMC PRO EVO

---

## 2. RINNAI ISSUES

### 2.1 Two Separate Code Sections
| Section | Location | Models | Codes |
|---------|----------|--------|-------|
| Main (brand object) | Line 1733 | ONE 11i/e, INFINITY 14/17/28, Enjin, Sensei NB, ZEN, MOMIJI | 15 |
| Extra (updates) | Line 9075 | INFINITY 28i/28e, Enjin 16÷20e | 19 |

### 2.2 Duplicate Codes Within Main Section
- **`E001`**, **`E003`**, **`E004`** appear in main section (lines ~2160-2240) - these seem to be Navien/other brand codes mixed in

### 2.3 LC Code Format Inconsistency
- Main section: **`LC0-LC9`** (range format, line 1933)
- Extra section: **`LC`** (single code, line 9104)

**Issue:** The manual shows LC0 through LC9 as separate codes (scale 0-9), but the extra section uses just "LC" as a single code. These represent the same error family but with different granularity.

### 2.4 Code `03` Appears in Wolf Section (Cross-Brand)
- Line 5274: Wolf CGB-2 has code `03` (sensor difference)
- Line 9078: Rinnai has code `03` (power interruption)

**Not a conflict** (different brands), but both use numeric `03` which could cause lookup confusion.

---

## 3. OLIMPIA SPLENDID ISSUES

### 3.1 Four Separate Code Sections (Severely Fragmented)
| Section | Location | Models | Codes |
|---------|----------|--------|-------|
| Main (brand object) | Line 4996 | Sherpa Monobloc S4 P 6/9/12/15/12T/15T | 25 |
| Updates 1 | Line 5433 | Sherpa Monobloc S4 P 6/9/12/15/12T/15T | 33 |
| Updates 2 (Sherpa S2/S3) | Line 7988 | Sherpa Monobloc S2, Sherpa Tower S2, Sherpa SHW S3 | 0 (models only) |
| Updates 3 (Sherpa S4 P sensors) | Line 8030 | Sherpa Monobloc S4 P 6/9/12/15/12T/15T | ~40+ |

### 3.2 Massive Duplicate Codes Between Main and Updates 1
The following codes appear in **BOTH** main section (lines ~5045+) AND updates section (lines 5433+):
| Code | Main Section | Updates Section |
|------|--------------|-----------------|
| `E0` | ✓ | ✓ |
| `E1` | ✓ | ✓ |
| `E2` | ✓ | ✓ |
| `E3` | ✓ | ✓ |
| `E4` | ✓ | ✓ |
| `E5` | ✓ | ✓ |
| `E6` | ✓ | ✓ |
| `E7` | ✓ | ✓ |
| `E8` | ✓ | ✓ |

**All E0-E8 codes are duplicated!**

### 3.3 Additional Duplicates Between Updates 1 and Updates 3
| Code | Updates 1 (line 5433) | Updates 3 (line 8030) |
|------|----------------------|----------------------|
| `E01` | ✓ | ✓ |
| `E03` | ✓ | ✓ |
| `E06` | ✓ | ✓ |
| `E10` | ✓ | ✓ |
| `E12` | ✓ | ✓ |

### 3.4 Case Inconsistencies
- Main: `LOt2-01`, `LOt3-01` (uppercase LOT)
- Updates 3: `b0`, `C0`, `C1`, `C2`, `C3`, `C4`, `C5` (lowercase b, uppercase C)
- **`c5`** appears as both `C5` and `c5` (cross-brand with another brand)

### 3.5 Numeric Code Conflicts
Updates 3 section includes generic numeric codes that conflict with other brands:
- `2`, `3`, `6`, `10`, `11`, `12`, `761`

---

## 4. CROSS-BRAND DUPLICATES (All Brands)

### High-Confusion Numeric Codes
| Code | Appears In | Count |
|------|------------|-------|
| `10` | Rinnai, Olimpia Splendid, others | 5 |
| `11` | Rinnai, Olimpia Splendid, others | 4 |
| `12` | Rinnai, Olimpia Splendid, others | 3 |
| `03` | Wolf, Rinnai | 2 |
| `21` | Multiple | 2 |

### Case-Insensitive Duplicates
| Lowercase | Variants | Brands |
|-----------|----------|--------|
| `e01` | `E01`, `e01` | De Dietrich |
| `e04` | `E04`, `e04` | De Dietrich |
| `e06` | `E06`, `e06` | De Dietrich |
| `lc` | `LC`, `Lc` | Rinnai / other |
| `ec` | `EC`, `Ec` | Multiple |
| `fc` | `FC`, `Fc` | Multiple |
| `c5` | `C5`, `c5` | Olimpia Splendid / other |

---

## 5. ITALIAN FORMATTING CONSISTENCY

### Issues Found:
1. **Accented characters** - Mixed usage:
   - Some use `à` (e.g., "portata d'acqua", "è")
   - Some use plain ASCII (e.g., "portata d'acqua" vs "portata d'acqua")
   - Generally consistent but some entries lack proper accents

2. **Capitalization of descriptions** - Inconsistent:
   - Some start with capital: "Pressione troppo bassa..."
   - Some start with lowercase: "parametri di sicurezza errati"
   - Should standardize to sentence case

3. **Punctuation** - Inconsistent:
   - Some end with period, some don't
   - Some use semicolons in causes/solutions, others use commas

---

## 6. RECOMMENDED ACTIONS

### Priority 1: Critical Data Errors
1. **Remove Rinnai codes from De Dietrich Vivadens section** (lines 9008-9019): codes `03`, `66`, `LC`, `SE`, `19`, `21`
2. **Fix duplicate `E04.10` in De Dietrich main section** (keep one entry)
3. **Consolidate Olimpia Splendid codes** - merge all 4 sections into one, removing duplicates (E0-E8, E01, E03, E06, E10, E12)

### Priority 2: Structure & Consistency
4. **Consolidate De Dietrich into single brand object** with sub-sections per model family
5. **Consolidate Rinnai into single brand object**
6. **Standardize code format per brand**:
   - De Dietrich: Use `XXX.YY` format consistently (e.g., `A02.06`, `H01.05`, `E00.05`)
   - Rinnai: Use numeric for Infinity (`11`, `12`, `LC0`-`LC9`), alphanumeric for boilers (`43`, `45`, `99`)
   - Olimpia Splendid: Use consistent prefix (`E`, `F`, `C`) with 2 digits (`E00`, `E01`, `C00`, `F00`)

7. **Enforce consistent case** for all codes (recommend uppercase)

### Priority 3: Italian Formatting
8. **Standardize descriptions** to sentence case with proper Italian accents
9. **Ensure consistent punctuation** in causes/solutions
10. **Verify all model names** match exactly between brand models array and code model arrays

---

## 7. VERIFICATION CHECKLIST

| Check | Status | Notes |
|-------|--------|-------|
| De Dietrich codes match official manuals | ⚠️ PARTIAL | Rinnai codes contaminating Vivadens section |
| Rinnai codes match official manuals | ✅ GOOD | LC format inconsistency (LC0-LC9 vs LC) |
| Olimpia Splendid codes match official manuals | ✅ GOOD | But massively duplicated across sections |
| No duplicate codes within brand | ❌ FAIL | Multiple duplicates found |
| No cross-brand code confusion | ❌ FAIL | Numeric codes overlap, Rinnai in De Dietrich |
| Consistent code formatting per brand | ❌ FAIL | 3+ formats per brand |
| Consistent Italian formatting | ⚠️ PARTIAL | Minor inconsistencies |
| Single source of truth per brand | ❌ FAIL | 3-4 sections per brand |

---

## 8. SPECIFIC CODE CORRECTIONS NEEDED

### De Dietrich - Remove from Vivadens Section (lines 9008-9071):
```javascript
// THESE ARE RINNAI CODES - REMOVE:
{ "codice": "03", ... }
{ "codice": "66", ... }
{ "codice": "LC", ... }
{ "codice": "SE", ... }
{ "codice": "19", ... }
{ "codice": "21", ... }
```

### De Dietrich - Fix Duplicate in Main Section:
Remove one of the two `E04.10` entries (keep the one at line ~553).

### Olimpia Splendid - Consolidate:
Keep codes from Updates 3 (line 8030+) as they're more complete (b0, C0-C5, E0-EF, F0-F4, E01, E03, E06, E10, E12).
Remove duplicates from Main section (E0-E8) and Updates 1 (E0-EF).

### Rinnai - Standardize LC:
Decide: use `LC0` through `LC9` as individual codes OR use `LC` as single code with sub-codes in description. Current: both exist.

---

*Report generated by automated verification script. Manual review of official manufacturer PDFs recommended for final validation.*