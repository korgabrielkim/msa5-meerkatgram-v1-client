// rule들을 하나로 모아서 내보내는 역할을 함
// 해당 기능에서 사용할 유효성 검사 항목들을 모아서 그룹을 지어 관리의 용이성을 높이기 위한 기능

import { email, password } from "../../rule/userRule.js";

export default{
  email,
  password
}
