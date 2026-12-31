# Bài 4: Ghi chú test bao quanh src/pricing.js

- Họ tên: Bùi Văn Phương
- Lớp: CNTT3

Mức AI: AI-0 (tự hỏi mã bằng `node -e`, tự viết test, không hỏi agent).

## Điều README nói và điều mã làm

Mỗi dòng một điều của bảng giá trong `README.md` em đã thử. Cột "Lệnh" ghi lệnh `node -e` đã chạy (trong dấu backtick). Cột cuối ghi `Khớp` hoặc `Chỗ lạ`.

| Điều trong README | Lệnh | Mã trả về | Khớp hay Chỗ lạ |
|---|---|---|---|
| Giặt sấy 15.000đ/kg (tối thiểu 3 kg), tổng làm tròn đến nghìn đồng | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:2}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `45000 Giặt sấy 3 kg x 15.000đ = 45.000đ` | Khớp |
| Cân làm tròn lên 0,5 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:3.2}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `53000 Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Khớp |
| Giặt ủi 25.000đ/kg, gấp trong ngày cộng 50% | `node -e "const p=require('./src/pricing'); const d={service:'wash_iron',kg:3,rush:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `113000 Giặt ủi 3 kg x 25.000đ, gấp +50% = 113.000đ` | Khớp |
| Ủi 12.000đ/kg (tối thiểu 2 kg), gấp cộng 30% | `node -e "const p=require('./src/pricing'); const d={service:'iron',kg:1.5,rush:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `31000 Ủi 2 kg x 12.000đ, gấp +30% = 31.000đ` | Khớp |
| Khách thành viên giảm 10% cho đơn từ 5 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:5,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `75000 Giặt sấy 5 kg x 15.000đ = 75.000đ` | Chỗ lạ |
| Khách thành viên giảm 10% cho giặt khô từ 5 món | `node -e "const p=require('./src/pricing'); const d={service:'dry_clean',item_count:5,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `300000 Giặt khô 5 món x 60.000đ = 300.000đ` | Chỗ lạ |
| Dịch vụ không có trong bảng giá | `node -e "const p=require('./src/pricing'); const d={service:'unknown',kg:3}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `-1 Dịch vụ không rõ: unknown` | Chỗ lạ |

## Kết quả

- Tệp test bao quanh, số test: `test/pricing-characterization.test.js`, 7 test.
- Chỗ lạ đã ghi lại (chưa sửa), test nào ghi: Đúng 5 kg / 5 món không được giảm 10% (mã dùng `> 5` thay vì `>= 5`) ghi ở test `bao quanh: thành viên đúng 5 kg hoặc 5 món không được giảm 10% (chỗ lạ, ghi lại, chưa sửa)`; dịch vụ không rõ trả về `-1` và chuỗi `'Dịch vụ không rõ: unknown'` ghi ở test `bao quanh: dịch vụ không rõ trả về -1 và thông báo (chỗ lạ, ghi lại, chưa sửa)`.
- Kết quả lệnh broken (bản sai nào đỏ, bản nào xanh): Cả 3 bản sai đều đỏ (`broken_1_member_from_5.js`: đỏ 1/7; `broken_2_round_up.js`: đỏ 1/7; `broken_3_iron_rush_50.js`: đỏ 1/7), không có bản nào xanh.
