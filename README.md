# hw05-delivery.js მიტანის საფასურის კალკულატორი

## ტერმინალის შედეგი როდესაც შეკვეთა >=100

--- შეკვეთის დეტალები ---
შეკვეთის თანხა: 101 ₾
მანძილი: 12 კმ
წევრის სტატუსი: არაწევრი
სტატუსი: free delivery(for membership or product which costs more than 99$)
მიტანის საფასური: 0 ₾
სულ გადასახდელი: 101 ₾
## ტერმინალის შედეგი როდესაც შეკვეთა !> 100

--- შეკვეთის დეტალები ---
შეკვეთის თანხა: 12 ₾
მანძილი: 12 კმ
წევრის სტატუსი: არაწევრი
სტატუსი: Standart tarif
მიტანის საფასური: 13.5 ₾
სულ გადასახდელი: 25.5 ₾
## membership true

--- შეკვეთის დეტალები ---
შეკვეთის თანხა: 12 ₾
მანძილი: 12 კმ
წევრის სტატუსი: წევრი
სტატუსი: free delivery(for membership or product which costs more than 99$)
მიტანის საფასური: 0 ₾
სულ გადასახდელი: 12 ₾

## შეცდომები:
ერთადერთი ReferenceError მქონდა, "False" დავწერე "false" მაგივრად მე-9 სტრიქონში
"const isMember = False;"
error - "
Uncaught ReferenceError ReferenceError: False is not defined
    at <anonymous> (c:\Users\maxun\delivery.js:9:18)
    at <anonymous> (<node_internals>/internal/modules/cjs/loader:1968:14)
    at <anonymous> (<node_internals>/internal/modules/cjs/loader:2108:10)
    at <anonymous> (<node_internals>/internal/modules/cjs/loader:1690:32)
    at <anonymous> (<node_internals>/internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (<node_internals>/internal/modules/cjs/loader:261:19)
    at executeUserEntryPoint (<node_internals>/internal/modules/run_main:173:5)
    at <anonymous> (<node_internals>/internal/main/run_main_module:33:47)
Process exited with code 1"
