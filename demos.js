// Standalone browser examples. No backend, storage or real user data.
const demos = {
    budget(root) {
        const money = new Intl.NumberFormat(local('en-US', 'tr-TR'), {style:'currency', currency:'TRY'});
        root.innerHTML = `<small>Mini demo · ${local('Sample budget, resets on close', 'Örnek bütçe, kapatınca sıfırlanır')}</small>
            <output aria-live="polite"></output>
            <form>
                <select aria-label="${local('Type','Tür')}">
                    <option value="-1">${local('Expense','Gider')}</option>
                    <option value="1">${local('Income','Gelir')}</option>
                </select>
                <label>${local('Amount (TRY)', 'Tutar (TL)')}
                    <input type="number" step="0.01" min="0.01" max="1000000" required value="250">
                </label>
                <button>${local('Add','Ekle')}</button>
            </form>
            <ul></ul>
            <button type="button">${local('Reset','Sıfırla')}</button>`;
        const entries = [];
        function render() {
            const balance = entries.reduce((sum, item) => sum + item, 0);
            root.querySelector('output').textContent = local('Balance ', 'Bakiye ') + money.format(balance / 100);
            root.querySelector('ul').innerHTML = entries.slice(-4).reverse().map(amount =>
                `<li>${amount > 0 ? local('Income','Gelir') : local('Expense','Gider')} · ${money.format(amount / 100)}</li>`).join('');
        }
        root.querySelector('form').onsubmit = event => {
            event.preventDefault();
            entries.push(Math.round(root.querySelector('input').valueAsNumber * 100) * Number(root.querySelector('select').value));
            render();
        };
        function reset() {
            entries.splice(0, entries.length, 500000, -125000);
            root.querySelector('form').reset();
            render();
        }
        root.querySelector('[type="button"]').onclick = reset;
        reset();
    },
    pair(root) {
        const pairs = local([
            ['Spicy kebab', 'Ayran', 'Cool yogurt softens the heat of the spices.'],
            ['Grilled fish', 'Lemon soda', 'Fresh citrus balances the richness of the fish.'],
            ['Baklava', 'Unsweetened black tea', 'The tannins balance the sweetness of the syrup.'],
            ['Mushroom pasta', 'Sparkling water', 'Bubbles refresh the palate between bites of creamy sauce.']
        ], [
            ['Acılı kebap', 'Ayran', 'Soğuk yoğurt, baharatın acısını yumuşatır.'],
            ['Izgara balık', 'Limonlu soda', 'Limonun asitliği balığın yağını dengeler.'],
            ['Baklava', 'Şekersiz siyah çay', 'Çayın burukluğu şerbetin tatlılığını dengeler.'],
            ['Mantarlı makarna', 'Maden suyu', 'Kabarcıklar kremalı sostan sonra ferahlık verir.']
        ]);
        root.innerHTML = `<small>Mini demo · ${local('Four preset pairings, no AI model running', 'Dört hazır eşleşme, yapay zekâ modeli çalışmaz')}</small>
            <label>${local('Choose a dish', 'Yemek seç')}<select>${pairs.map(([dish]) => `<option>${dish}</option>`).join('')}</select></label>
            <output aria-live="polite"></output>`;
        const select = root.querySelector('select');
        select.onchange = () => {
            const [, drink, reason] = pairs[select.selectedIndex];
            root.querySelector('output').innerHTML = `${drink}<p>${reason}</p>`;
        };
        select.onchange();
    },
    draw(root) {
        const teams = local(['Türkiye','Japan','Brazil','Germany','Mexico','France','Senegal','Canada'],
            ['Türkiye','Japonya','Brezilya','Almanya','Meksika','Fransa','Senegal','Kanada']);
        root.innerHTML = `<small>Mini demo · ${local('Eight sample teams, random draw without official seeding rules', 'Sekiz örnek takım, resmî torba kuralları olmadan rastgele kura')}</small>
            <div class="groups" aria-live="polite"></div><button>${local('Draw again','Yeniden kura çek')}</button>`;
        function draw() {
            for (let i = teams.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [teams[i], teams[j]] = [teams[j], teams[i]];
            }
            root.querySelector('.groups').innerHTML = ['A','B'].map((group, i) =>
                `<div><b>${local('Group ' + group, group + ' Grubu')}</b>
                <ol>${teams.slice(i*4, i*4+4).map(team => `<li>${team}</li>`).join('')}</ol></div>`).join('');
        }
        root.querySelector('button').onclick = draw;
        draw();
    }
};
