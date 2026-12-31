// Test bao quanh src/pricing.js: ghi lại hành vi đang có trước khi dọn, kể cả chỗ lạ (ghi lại, chưa sửa).
const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePrice, invoiceLine } = require('../src/pricing');

test('bao quanh: giặt sấy 3,5 kg (làm tròn 52.500đ thành 53.000đ và dòng hóa đơn)', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 3.5 }), 53000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 3.5 }), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

test('bao quanh: mức tối thiểu và làm tròn cân lên 0,5 kg', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 2 }), 45000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 2 }), 'Giặt sấy 3 kg x 15.000đ = 45.000đ');
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 3.2 }), 53000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 3.2 }), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

test('bao quanh: giặt ủi và gấp +50% (làm tròn nghìn gần nhất)', () => {
  assert.equal(calculatePrice({ service: 'wash_iron', kg: 3 }), 75000);
  assert.equal(calculatePrice({ service: 'wash_iron', kg: 3, rush: true }), 113000);
  assert.equal(invoiceLine({ service: 'wash_iron', kg: 3, rush: true }), 'Giặt ủi 3 kg x 25.000đ, gấp +50% = 113.000đ');
});

test('bao quanh: ủi tối thiểu 2 kg và gấp +30% (làm tròn xuống nghìn gần nhất)', () => {
  assert.equal(calculatePrice({ service: 'iron', kg: 1.5 }), 24000);
  assert.equal(calculatePrice({ service: 'iron', kg: 1.5, rush: true }), 31000);
  assert.equal(invoiceLine({ service: 'iron', kg: 1.5, rush: true }), 'Ủi 2 kg x 12.000đ, gấp +30% = 31.000đ');
});

test('bao quanh: thành viên đúng 5 kg hoặc 5 món không được giảm 10% (chỗ lạ, ghi lại, chưa sửa)', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 5, member: true }), 75000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 5, member: true }), 'Giặt sấy 5 kg x 15.000đ = 75.000đ');
  assert.equal(calculatePrice({ service: 'dry_clean', item_count: 5, member: true }), 300000);
  assert.equal(invoiceLine({ service: 'dry_clean', item_count: 5, member: true }), 'Giặt khô 5 món x 60.000đ = 300.000đ');
});

test('bao quanh: thành viên trên 5 kg / 5 món được giảm 10% và giặt khô kết hợp gấp', () => {
  assert.equal(calculatePrice({ service: 'wash_dry', kg: 6, member: true }), 81000);
  assert.equal(invoiceLine({ service: 'wash_dry', kg: 6, member: true }), 'Giặt sấy 6 kg x 15.000đ, thành viên -10% = 81.000đ');
  assert.equal(calculatePrice({ service: 'dry_clean', item_count: 6, member: true, rush: true }), 486000);
  assert.equal(invoiceLine({ service: 'dry_clean', item_count: 6, member: true, rush: true }), 'Giặt khô 6 món x 60.000đ, thành viên -10%, gấp +50% = 486.000đ');
});

test('bao quanh: dịch vụ không rõ trả về -1 và thông báo (chỗ lạ, ghi lại, chưa sửa)', () => {
  assert.equal(calculatePrice({ service: 'unknown', kg: 3 }), -1);
  assert.equal(invoiceLine({ service: 'unknown', kg: 3 }), 'Dịch vụ không rõ: unknown');
});
