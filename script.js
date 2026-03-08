// دالة لتحويل اللون من HEX إلى RGB
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// دالة لتحويل RGB إلى HEX
function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// دالة لتفتيح اللون
function lightenColor(hex, percent) {
    const rgb = hexToRgb(hex);
    const r = Math.min(255, rgb.r + (255 - rgb.r) * percent / 100);
    const g = Math.min(255, rgb.g + (255 - rgb.g) * percent / 100);
    const b = Math.min(255, rgb.b + (255 - rgb.b) * percent / 100);
    return rgbToHex(Math.round(r), Math.round(g), Math.round(b));
}

// دالة لتغميق اللون
function darkenColor(hex, percent) {
    const rgb = hexToRgb(hex);
    const r = Math.max(0, rgb.r - rgb.r * percent / 100);
    const g = Math.max(0, rgb.g - rgb.g * percent / 100);
    const b = Math.max(0, rgb.b - rgb.b * percent / 100);
    return rgbToHex(Math.round(r), Math.round(g), Math.round(b));
}

// دالة للحصول على اللون المكمل
function getComplementaryColor(hex) {
    const rgb = hexToRgb(hex);
    const r = 255 - rgb.r;
    const g = 255 - rgb.g;
    const b = 255 - rgb.b;
    return rgbToHex(r, g, b);
}

// دالة للحصول على الألوان المتجاورة
function getAnalogousColors(hex) {
    // تبسيط: تحويل اللون الأساسي إلى درجات قريبة
    const colors = [];
    colors.push(lightenColor(hex, 20));
    colors.push(hex);
    colors.push(darkenColor(hex, 20));
    return colors;
}

// دالة للحصول على الألوان الثلاثية
function getTriadicColors(hex) {
    // تبسيط: استخدام تدرجات مختلفة
    const colors = [];
    colors.push(hex);
    colors.push(lightenColor(hex, 40));
    colors.push(darkenColor(hex, 30));
    return colors;
}

// دالة لتحديث التنسيقات
function updatePalettes() {
    const primaryColor = document.getElementById('primaryColor').value;
    const secondaryColor = document.getElementById('secondaryColor').value;
    
    // تحديث النصوص السداسية
    document.getElementById('primaryHex').textContent = primaryColor;
    document.getElementById('secondaryHex').textContent = secondaryColor;
    
    // إنشاء التنسيقات
    const palettes = [
        {
            title: 'أنيق ورسمي',
            colors: [primaryColor, darkenColor(primaryColor, 30), secondaryColor],
            description: 'مثالي للمناسبات الرسمية والعمل'
        },
        {
            title: 'كاجوال وعصري',
            colors: [primaryColor, lightenColor(primaryColor, 30), lightenColor(secondaryColor, 30)],
            description: 'إطلالة يومية مريحة وعصرية'
        },
        {
            title: 'جريء ومبتكر',
            colors: [primaryColor, getComplementaryColor(primaryColor), secondaryColor],
            description: 'لإطلالة ملفتة وجريئة'
        },
        {
            title: 'ناعم ورومانسي',
            colors: [lightenColor(primaryColor, 40), lightenColor(secondaryColor, 40), darkenColor(primaryColor, 20)],
            description: 'ألوان ناعمة تناسب الإطلالات الرومانسية'
        }
    ];
    
    // عرض التنسيقات
    const palettesContainer = document.getElementById('colorPalettes');
    palettesContainer.innerHTML = '';
    
    palettes.forEach(palette => {
        const card = document.createElement('div');
        card.className = 'palette-card';
        
        const colorsHtml = palette.colors.map(color => 
            `<div class="color-dot" style="background-color: ${color}"></div>`
        ).join('');
        
        card.innerHTML = `
            <div class="palette-title">${palette.title}</div>
            <div class="palette-colors">${colorsHtml}</div>
            <div class="palette-description">${palette.description}</div>
        `;
        
        palettesContainer.appendChild(card);
    });
    
    // تحديث أمثلة قواعد الألوان
    document.getElementById('monoExample').innerHTML = `
        <div class="color-dot" style="background-color: ${primaryColor}"></div>
        <div class="color-dot" style="background-color: ${lightenColor(primaryColor, 30)}"></div>
        <div class="color-dot" style="background-color: ${darkenColor(primaryColor, 30)}"></div>
    `;
    
    document.getElementById('compExample').innerHTML = `
        <div class="color-dot" style="background-color: ${primaryColor}"></div>
        <div class="color-dot" style="background-color: ${getComplementaryColor(primaryColor)}"></div>
        <div class="color-dot" style="background-color: ${secondaryColor}"></div>
    `;
    
    const analogousColors = getAnalogousColors(primaryColor);
    document.getElementById('anaExample').innerHTML = analogousColors.map(color => 
        `<div class="color-dot" style="background-color: ${color}"></div>`
    ).join('');
    
    const triadicColors = getTriadicColors(primaryColor);
    document.getElementById('triExample').innerHTML = triadicColors.map(color => 
        `<div class="color-dot" style="background-color: ${color}"></div>`
    ).join('');
    
    // تحديث اقتراحات الإطلالات
    updateOutfitSuggestions(primaryColor, secondaryColor);
}

// دالة لتحديث اقتراحات الإطلالات
function updateOutfitSuggestions(primaryColor, secondaryColor) {
    const outfits = [
        {
            title: 'إطلالة صيفية',
            items: ['قميص', 'بنطلون', 'حذاء', 'إكسسوارات'],
            description: 'اجمع بين الألوان الفاتحة للحصول على إطلالة صيفية منعشة'
        },
        {
            title: 'إطلالة شتوية',
            items: ['جاكيت', 'كنزة صوف', 'بنطلون', 'حذاء شتوي'],
            description: 'استخدم الألوان الداكنة والدافئة لإطلالة شتوية أنيقة'
        },
        {
            title: 'إطلالة رياضية',
            items: ['تيشيرت رياضي', 'شورت أو بنطلون رياضي', 'حذاء رياضي'],
            description: 'اختر ألواناً متناسقة ومريحة للأنشطة الرياضية'
        }
    ];
    
    const outfitContainer = document.getElementById('outfitSuggestions');
    outfitContainer.innerHTML = '';
    
    outfits.forEach(outfit => {
        const card = document.createElement('div');
        card.className = 'outfit-card';
        
        card.innerHTML = `
            <div class="outfit-title">${outfit.title}</div>
            <div class="outfit-colors">
                <div class="color-dot" style="background-color: ${primaryColor}"></div>
                <div class="color-dot" style="background-color: ${secondaryColor}"></div>
                <div class="color-dot" style="background-color: ${lightenColor(primaryColor, 30)}"></div>
            </div>
            <div class="outfit-description">
                <strong>القمصان:</strong> ${outfit.items[0]}<br>
                <strong>البناطلين:</strong> ${outfit.items[1]}<br>
                <strong>الأحذية:</strong> ${outfit.items[2]}<br>
                <strong>الإكسسوارات:</strong> ${outfit.items[3] || 'اختيارية'}<br>
                <br>
                ${outfit.description}
            </div>
        `;
        
        outfitContainer.appendChild(card);
    });
}

// إضافة مستمعي الأحداث
document.addEventListener('DOMContentLoaded', () => {
    // تحديث التنسيقات عند تحميل الصفحة
    updatePalettes();
    
    // مستمع حدث لزر التوليد
    document.getElementById('generateBtn').addEventListener('click', updatePalettes);
    
    // مستمعي أحداث لتغيير الألوان
    document.getElementById('primaryColor').addEventListener('input', (e) => {
        document.getElementById('primaryHex').textContent = e.target.value;
    });
    
    document.getElementById('secondaryColor').addEventListener('input', (e) => {
        document.getElementById('secondaryHex').textContent = e.target.value;
    });
    
    // إضافة تفاعلية لبطاقات القواعد
    document.querySelectorAll('.rule-card').forEach(card => {
        card.addEventListener('click', () => {
            // يمكن إضافة وظائف إضافية هنا
            console.log('تم النقر على قاعدة: ' + card.querySelector('h3').textContent);
        });
    });
});

// إضافة بعض الوظائف المساعدة للتحسين
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// وظيفة لتبديل الألوان العشوائية (اختيارية)
function randomizeColors() {
    document.getElementById('primaryColor').value = getRandomColor();
    document.getElementById('secondaryColor').value = getRandomColor();
    updatePalettes();
}