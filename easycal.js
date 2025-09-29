// EASYCAL
//
// Copyright (c) 2025 Joshua Lee Ockert <torstenvl@gmail.com>
//
// This software is provided 'as-is', without any express or implied
// warranty. In no event will the authors be held liable for any damages
// arising from the use of this software.
//
// Permission is granted to anyone to use this software for any purpose,
// including commercial applications, and to alter it and redistribute it
// freely, subject to the following restrictions:
//
// 1. The origin of this software must not be misrepresented; you must not
//    claim that you wrote the original software. If you use this software
//    in a product, an acknowledgment in the product documentation would be
//    appreciated but is not required.
// 2. Altered source versions must be plainly marked as such, and must not be
//    misrepresented as being the original software.
// 3. This notice may not be removed or altered from any source distribution.

function attachDatePicker(inputSelector) {
    const input = typeof inputSelector === 'string' ? document.querySelector(inputSelector) : inputSelector;
    const container = document.createElement('div');
    container.style.position = 'relative';
    container.style.display = 'inline-flex';
    container.style.alignItems = 'center';
    container.style.marginBottom = '1rem';
    container.setAttribute('easycal-container', 'true');
    input.parentNode.insertBefore(container, input);
    container.appendChild(input);

    const iconcont = document.createElement('div');
    iconcont.style.display = 'flex';
    iconcont.style.alignItems = 'center';
    iconcont.style.justifyContent = 'center';
    iconcont.style.height = '1.3em';
    iconcont.style.padding = '0.1em 0.2em';
    iconcont.style.borderRadius = '4px';
    iconcont.style.cursor = 'pointer';
    iconcont.style.fontSize = '1.2em';
    iconcont.style.lineHeight = '1';
    iconcont.style.textAlign = 'center';
    iconcont.style.whiteSpace = 'nowrap';
    iconcont.setAttribute('aria-label', 'Open calendar');
    iconcont.setAttribute('role', 'button');
    iconcont.setAttribute('aria-expanded', 'false');
    iconcont.innerHTML = '&#x1F4C5;&#xFE0E;';
    iconcont.tabIndex = 0;
    iconcont.onkeydown = e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (popup.style.display === 'block') {
                popup.style.display = 'none';
                iconcont.setAttribute('aria-expanded', 'false');
            } else {
                focusedDate = input.value ? new Date(input.value + 'T00:00:00') : new Date();
                viewDate = new Date(focusedDate);
                popup.style.display = 'block';
                iconcont.setAttribute('aria-expanded', 'true');
                renderCalendar();
            }
        }
    };
    container.appendChild(iconcont);

    const popup = document.createElement('div');
    popup.style.position = 'absolute';
    popup.style.top = '40px';
    popup.style.left = '0';
    popup.style.background = 'white';
    popup.style.border = '1px solid #ccc';
    popup.style.padding = '10px';
    popup.style.display = 'none';
    popup.style.zIndex = '100';
    popup.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    container.appendChild(popup);

    let viewDate = new Date();
    let focusedDate = new Date();
    let calendarHasFocus = false;

    iconcont.addEventListener('click', () => {
        if (popup.style.display === 'block') {
            popup.style.display = 'none';
            iconcont.setAttribute('aria-expanded', 'false');
        } else {
            focusedDate = input.value ? new Date(input.value + 'T00:00:00') : new Date();
            viewDate = new Date(focusedDate);
            popup.style.display = 'block';
            iconcont.setAttribute('aria-expanded', 'true');
            renderCalendar();
        }
    });

    popup.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('click', e => {
        if (!e.target.closest('[easycal-container]')) {
            if (popup.style.display === 'block') {
                popup.style.display = 'none';
                iconcont.setAttribute('aria-expanded', 'false');
            }
        }
    });

    function updateFocusedDateStyle() {
        const cells = popup.querySelectorAll('td[data-date]');
        cells.forEach(cell => {
            const day = parseInt(cell.getAttribute('data-date'));
            const year = viewDate.getFullYear();
            const month = viewDate.getMonth();
            const today = new Date();
            const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
            const isToday = isCurrentMonth && day === today.getDate();
            const isFocused = focusedDate.getFullYear() === year &&
                             focusedDate.getMonth() === month &&
                             focusedDate.getDate() === day;

            let style = 'text-align: center; font-size: smaller; padding: 3px; cursor: pointer;';
            if (isToday) {
                style += ' background-color: #cce5ff; font-weight: bold;';
            }
            if (isFocused) {
                if (calendarHasFocus) {
                    style += ' outline: 2px solid #007acc; background-color: #e6f3ff;';
                } else {
                    style += ' outline: 2px solid #999; background-color: #f0f0f0;';
                }
            }
            cell.style.cssText = style;
        });
    }

    function announceFocusedDate() {
        const announcement = document.getElementById('dateAnnouncement');
        if (announcement) {
            const dateStr = focusedDate.toLocaleDateString(undefined, {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            announcement.textContent = dateStr;
        }
    }

    function handleCalendarKeydown(e) {
        const year = focusedDate.getFullYear();
        const month = focusedDate.getMonth();
        const date = focusedDate.getDate();

        switch (e.key) {
            case 'ArrowLeft':
                e.preventDefault();
                focusedDate.setDate(date - 1);
                if (focusedDate.getMonth() !== month) {
                    viewDate = new Date(focusedDate);
                    renderCalendar();
                } else {
                    updateFocusedDateStyle();
                }
                announceFocusedDate();
                break;
            case 'ArrowRight':
                e.preventDefault();
                focusedDate.setDate(date + 1);
                if (focusedDate.getMonth() !== month) {
                    viewDate = new Date(focusedDate);
                    renderCalendar();
                } else {
                    updateFocusedDateStyle();
                }
                announceFocusedDate();
                break;
            case 'ArrowUp':
                e.preventDefault();
                focusedDate.setDate(date - 7);
                if (focusedDate.getMonth() !== month) {
                    viewDate = new Date(focusedDate);
                    renderCalendar();
                } else {
                    updateFocusedDateStyle();
                }
                announceFocusedDate();
                break;
            case 'ArrowDown':
                e.preventDefault();
                focusedDate.setDate(date + 7);
                if (focusedDate.getMonth() !== month) {
                    viewDate = new Date(focusedDate);
                    renderCalendar();
                } else {
                    updateFocusedDateStyle();
                }
                announceFocusedDate();
                break;
            case 'Enter':
            case ' ':
                e.preventDefault();
                const day = focusedDate.getDate().toString().padStart(2, '0');
                const formatted = `${focusedDate.getFullYear()}-${(focusedDate.getMonth() + 1).toString().padStart(2, '0')}-${day}`;
                input.value = formatted;
                popup.style.display = 'none';
                iconcont.setAttribute('aria-expanded', 'false');
                iconcont.focus();
                break;
            case 'Escape':
                e.preventDefault();
                popup.style.display = 'none';
                iconcont.setAttribute('aria-expanded', 'false');
                iconcont.focus();
                break;
        }
    }

    function renderCalendar() {
        const year = viewDate.getFullYear();
        const month = viewDate.getMonth();
        const today = new Date();
        const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDay = new Date(year, month, 1).getDay();

        const currentYear = today.getFullYear();
        const yearOptions = Array.from({ length: 101 }, (_, i) => currentYear - 50 + i)
            .map(y => `<option value="${y}" ${y === year ? 'selected' : ''}>${y}</option>`)
            .join('');

        const monthOptions = Array.from({ length: 12 }, (_, i) => {
            const date = new Date(2000, i);
            const name = date.toLocaleString(undefined, { month: 'long' });
            return `<option value="${i}" ${i === month ? 'selected' : ''}>${name}</option>`;
        }).join('');

        let html = `
            <div aria-live="polite" aria-atomic="true" id="dateAnnouncement" style="position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;"></div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <button id="prevMonth">&lt;</button>
                <select id="yearSelect">${yearOptions}</select>
                <select id="monthSelect">${monthOptions}</select>
                <button id="nextMonth">&gt;</button>
            </div>
            <div style="text-align:center; margin-bottom:10px;">
                <button id="goToday">Today</button>
            </div>
            <table id="calendarGrid" role="grid" tabindex="0" aria-label="Calendar for ${new Date(year, month).toLocaleString(undefined, { month: 'long', year: 'numeric' })}" style="border-collapse: collapse; width: 100%; outline: none;">
                <tr>${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<th style="text-align: center; font-size: smaller; padding: 3px;">${d}</th>`).join('')}</tr>
                <tr>
        `;

        for (let i = 0; i < firstDay; i++) html += `<td style="text-align: center; font-size: smaller; padding: 3px;"></td>`;

        for (let d = 1; d <= daysInMonth; d++) {
            const isToday = isCurrentMonth && d === today.getDate();
            const isFocused = focusedDate.getFullYear() === year &&
                             focusedDate.getMonth() === month &&
                             focusedDate.getDate() === d;
            const todayStyles = isToday ? 'background-color: #cce5ff; font-weight: bold;' : '';
            const focusStyles = isFocused ? (calendarHasFocus ?
                'outline: 2px solid #007acc; background-color: #e6f3ff;' :
                'outline: 2px solid #999; background-color: #f0f0f0;') : '';
            html += `<td data-date="${d}" style="text-align: center; font-size: smaller; padding: 3px; cursor: pointer; ${todayStyles} ${focusStyles}">${d}</td>`;
            if ((d + firstDay) % 7 === 0) html += `</tr><tr>`;
        }

        html += `</tr></table>`;
        popup.innerHTML = html;

        const calendarGrid = document.getElementById('calendarGrid');
        calendarGrid.addEventListener('keydown', handleCalendarKeydown);
        calendarGrid.addEventListener('focus', () => {
            calendarHasFocus = true;
            updateFocusedDateStyle();
        });
        calendarGrid.addEventListener('blur', () => {
            calendarHasFocus = false;
            updateFocusedDateStyle();
        });

        if (popup.style.display === 'block') {
            setTimeout(() => {
                calendarGrid.focus();
                announceFocusedDate();
            }, 0);
        }

        document.getElementById('prevMonth').onclick = () => {
            viewDate.setMonth(viewDate.getMonth() - 1);
            renderCalendar();
        };
        document.getElementById('nextMonth').onclick = () => {
            viewDate.setMonth(viewDate.getMonth() + 1);
            renderCalendar();
        };
        document.getElementById('yearSelect').onchange = e => {
            viewDate.setFullYear(parseInt(e.target.value));
            focusedDate.setFullYear(parseInt(e.target.value));
            renderCalendar();
        };
        document.getElementById('monthSelect').onchange = e => {
            viewDate.setMonth(parseInt(e.target.value));
            focusedDate.setFullYear(viewDate.getFullYear());
            focusedDate.setMonth(parseInt(e.target.value));
            renderCalendar();
        };
        document.getElementById('goToday').onclick = () => {
            viewDate = new Date();
            focusedDate = new Date();
            renderCalendar();
        };

        popup.querySelectorAll('td').forEach(td => {
            if (td.textContent) {
                td.addEventListener('click', () => {
                    const day = td.textContent.padStart(2, '0');
                    const formatted = `${viewDate.getFullYear()}-${(viewDate.getMonth() + 1).toString().padStart(2, '0')}-${day}`;
                    input.value = formatted;
                    popup.style.display = 'none';
                });
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[easycal]').forEach(input => {
        attachDatePicker(input);
    });
});
