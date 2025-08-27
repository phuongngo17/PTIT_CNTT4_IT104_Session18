import React, { useCallback, useState } from 'react'

export default function ColorPicker() {
    const [color, setColor] = useState("ffffff");
    const handleChangeColor = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setColor(e.target.value);
    }, []);
  return (
    <div>
          <div>
              <label htmlFor="">Màu người dùng chọn:</label><br />
              <input type="color" value={color} onChange={handleChangeColor} />
          </div>
          <div>
              <label htmlFor="">Màu hiển thị:</label>
              <div style={{marginTop:"10px",width:"150px",height:"80px",border:"1px solid #ccc",backgroundColor:color}}></div>
          </div>
    </div>
  )
}
