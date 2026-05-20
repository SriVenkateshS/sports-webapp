function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(function(modal) {
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
});

function toggleMobileNav() {
  const menu = document.getElementById('mobileMenu');
  const icon = document.getElementById('menuIcon');
  if (menu) {
    menu.classList.toggle('hidden');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(function(link) {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });
});

function drawStatsChart(canvasId, data, label) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;

  const rect = canvas.getBoundingClientRect();
  var w = rect.width || parseFloat(canvas.getAttribute('width')) || 500;
  var h = rect.height || parseFloat(canvas.getAttribute('height')) || 240;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const width = w;
  const height = h;
  const padding = { top: 30, bottom: 40, left: 50, right: 20 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, width, height);

  if (!data || data.length === 0) {
    ctx.fillStyle = '#718096';
    ctx.font = '14px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No data available', width / 2, height / 2);
    return;
  }

  const maxVal = Math.max(...data.map(function(d) { return d.value; }), 1);
  const barWidth = chartW / data.length * 0.7;
  const gap = chartW / data.length * 0.3;

  ctx.fillStyle = '#1a202c';
  ctx.font = 'bold 14px Poppins, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label || 'Statistics', width / 2, 20);

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (var i = 0; i <= 4; i++) {
    var y = padding.top + (chartH / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();

    ctx.fillStyle = '#718096';
    ctx.font = '11px Poppins, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(Math.round(maxVal - (maxVal / 4) * i), padding.left - 8, y + 4);
  }

  var colors = ['#2b6cb0', '#e53e3e', '#f6ad55', '#38a169', '#805ad5', '#dd6b20', '#319795', '#d53f8c'];

  data.forEach(function(item, index) {
    var barH = (item.value / maxVal) * chartH;
    var x = padding.left + (chartW / data.length) * index + gap / 2;
    var y = padding.top + chartH - barH;

    ctx.shadowColor = 'rgba(0,0,0,0.1)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;

    var grad = ctx.createLinearGradient(x, y, x, padding.top + chartH);
    grad.addColorStop(0, colors[index % colors.length]);
    grad.addColorStop(1, colors[(index + 1) % colors.length]);
    ctx.fillStyle = grad;
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    var radius = 4;
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + barWidth - radius, y);
    ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
    ctx.lineTo(x + barWidth, padding.top + chartH);
    ctx.lineTo(x, padding.top + chartH);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#2d3748';
    ctx.font = 'bold 11px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.value, x + barWidth / 2, y - 6);

    ctx.fillStyle = '#4a5568';
    ctx.font = '10px Poppins, sans-serif';
    ctx.textAlign = 'center';
    var labelText = item.label;
    if (labelText.length > 8) labelText = labelText.substring(0, 8) + '...';
    ctx.fillText(labelText, x + barWidth / 2, padding.top + chartH + 16);

    ctx.fillStyle = 'transparent';
  });
}

function drawPitch(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  var w = rect.width || parseFloat(canvas.getAttribute('width')) || 300;
  var h = rect.height || parseFloat(canvas.getAttribute('height')) || 225;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  var grass = ctx.createLinearGradient(0, 0, 0, h);
  grass.addColorStop(0, '#2d8a4e');
  grass.addColorStop(0.5, '#38a169');
  grass.addColorStop(1, '#2d8a4e');
  ctx.fillStyle = grass;
  ctx.fillRect(0, 0, w, h);

  for (var i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)';
    ctx.fillRect((w / 10) * i, 0, w / 10, h);
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 2;

  var margin = 10;
  ctx.strokeRect(margin, margin, w - margin * 2, h - margin * 2);

  ctx.beginPath();
  ctx.moveTo(w / 2, margin);
  ctx.lineTo(w / 2, h - margin);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.12, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 3, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fill();

  var paW = w * 0.2;
  var paH = h * 0.55;
  ctx.strokeRect(margin, h / 2 - paH / 2, paW, paH);

  ctx.strokeRect(w - margin - paW, h / 2 - paH / 2, paW, paH);

  var gaW = w * 0.08;
  var gaH = h * 0.25;
  ctx.strokeRect(margin, h / 2 - gaH / 2, gaW, gaH);

  ctx.strokeRect(w - margin - gaW, h / 2 - gaH / 2, gaW, gaH);

  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.strokeRect(-2, h / 2 - gaH / 3, 8, gaH * 0.66);
  ctx.strokeRect(w - 6, h / 2 - gaH / 3, 8, gaH * 0.66);

  ctx.beginPath();
  ctx.arc(margin + paW * 0.3, h / 2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(w - margin - paW * 0.3, h / 2, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.font = '10px Poppins, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('⚽ SPORTS ARENA', w / 2, h - margin + 14);
}

function drawCircularChart(canvasId, percentage, color, label) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  var w = rect.width || canvas.getAttribute('width') || 80;
  var h = rect.height || canvas.getAttribute('height') || 80;

  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  var size = Math.min(parseFloat(w), parseFloat(h));
  var cx = parseFloat(w) / 2;
  var cy = parseFloat(h) / 2;
  var radius = size * 0.38;
  var lineWidth = size * 0.1;

  ctx.clearRect(0, 0, w, h);

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = lineWidth;
  ctx.stroke();

  var startAngle = -Math.PI / 2;
  var endAngle = startAngle + (Math.PI * 2 * (percentage / 100));
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAngle, endAngle);
  ctx.strokeStyle = color || '#2b6cb0';
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.fillStyle = '#1a202c';
  ctx.font = 'bold ' + Math.round(size * 0.18) + 'px Poppins, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(Math.round(percentage) + '%', cx, cy - size * 0.04);

  if (label) {
    ctx.fillStyle = '#718096';
    ctx.font = Math.round(size * 0.09) + 'px Poppins, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, cy + size * 0.12);
  }
}

document.addEventListener('DOMContentLoaded', function() {
  var circularCharts = document.querySelectorAll('[data-chart]');
  circularCharts.forEach(function(canvas) {
    var pct = parseFloat(canvas.getAttribute('data-percent')) || 75;
    var clr = canvas.getAttribute('data-color') || '#2b6cb0';
    var lbl = canvas.getAttribute('data-label') || '';
    drawCircularChart(canvas.id, pct, clr, lbl);
  });

  var barCharts = document.querySelectorAll('[data-barchart]');
  barCharts.forEach(function(canvas) {
    var rawData = canvas.getAttribute('data-values');
    var lbl = canvas.getAttribute('data-title') || 'Stats';
    if (rawData) {
      try {
        var data = JSON.parse(rawData);
        drawStatsChart(canvas.id, data, lbl);
      } catch(e) {
        console.warn('Invalid chart data for', canvas.id);
      }
    }
  });

  document.querySelectorAll('[data-pitch]').forEach(function(c) {
    drawPitch(c.id);
  });
});

window.addEventListener('load', function() {
  var circularCharts = document.querySelectorAll('[data-chart]');
  circularCharts.forEach(function(canvas) {
    var pct = parseFloat(canvas.getAttribute('data-percent')) || 75;
    var clr = canvas.getAttribute('data-color') || '#2b6cb0';
    var lbl = canvas.getAttribute('data-label') || '';
    drawCircularChart(canvas.id, pct, clr, lbl);
  });

  var barCharts = document.querySelectorAll('[data-barchart]');
  barCharts.forEach(function(canvas) {
    var rawData = canvas.getAttribute('data-values');
    var lbl = canvas.getAttribute('data-title') || 'Stats';
    if (rawData) {
      try {
        var data = JSON.parse(rawData);
        drawStatsChart(canvas.id, data, lbl);
      } catch(e) {
        console.warn('Invalid chart data for', canvas.id);
      }
    }
  });

  document.querySelectorAll('[data-pitch]').forEach(function(c) {
    drawPitch(c.id);
  });
});