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
    iconcont.innerHTML = '&#x1F4C5;&#xFE0E;';
    iconcont.tabIndex = 0;
    iconcont.onkeydown = e => {
        if (e.key === 'Enter' || e.key === ' ') {
            popup.style.display = popup.style.display === 'block' ? 'none' : 'block';
            renderCalendar();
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

    iconcont.addEventListener('click', () => {
        popup.style.display = popup.style.display === 'block' ? 'none' : 'block';
        renderCalendar();
    });

    popup.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('click', e => {
        if (!e.target.closest('[easycal-container]')) {
            popup.style.display = 'none';
        }
    });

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
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <button id="prevMonth">&lt;</button>
                <select id="yearSelect">${yearOptions}</select>
                <select id="monthSelect">${monthOptions}</select>
                <button id="nextMonth">&gt;</button>
            </div>
            <div style="text-align:center; margin-bottom:10px;">
                <button id="goToday">Today</button>
            </div>
            <table style="border-collapse: collapse; width: 100%;">
                <tr>${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<th style="text-align: center; font-size: smaller; padding: 3px;">${d}</th>`).join('')}</tr>
                <tr>
        `;

        for (let i = 0; i < firstDay; i++) html += `<td style="text-align: center; font-size: smaller; padding: 3px;"></td>`;

        for (let d = 1; d <= daysInMonth; d++) {
            const isToday = isCurrentMonth && d === today.getDate();
            const todayStyles = isToday ? 'background-color: #cce5ff; font-weight: bold;' : '';
            html += `<td style="text-align: center; font-size: smaller; padding: 3px; cursor: pointer; ${todayStyles}">${d}</td>`;
            if ((d + firstDay) % 7 === 0) html += `</tr><tr>`;
        }

        html += `</tr></table>`;
        popup.innerHTML = html;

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
            renderCalendar();
        };
        document.getElementById('monthSelect').onchange = e => {
            viewDate.setMonth(parseInt(e.target.value));
            renderCalendar();
        };
        document.getElementById('goToday').onclick = () => {
            viewDate = new Date();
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
