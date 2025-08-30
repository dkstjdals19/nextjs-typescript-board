export default function Register() {
  return (
    <div className="">
      <form method="POST" action="/api/auth/signup.ts" className="">
        <input name="email" type="email" placeholder="이메일을 입력하세요" className=""/>
        <input name="password" type="password" placeholder="비밀번호를 입력하세요" className=""/>
        <input name="name" type="text" placeholder="이름을 입력하세요" className=""/>
        <button type="submit" className="">회원가입</button>

      </form>
    </div>
     
  )
}

// 회원가입 버튼(submit)을 누르면 /api/auth/signup에 post요청을 보낼것
// {email:"", password:"", name:""} 이런 형태의 객체