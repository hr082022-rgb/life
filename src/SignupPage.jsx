// src/SignupPage.jsx
import { useMemo, useState } from "react";
import Modal from "./Modal.jsx";

export default function SignupPage({ onGoLogin }) {
  const [f, set] = useState({
    id: "",
    pw: "",
    pw2: "",
    email: "",
    name: "",
    phone: "",
    birth: "",
    mkt: false,
    sms: false,
    mail: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [m, setM] = useState({
    open: false,
    title: "",
    msg: "",
    showCancel: false,
    confirmText: "확인",
    cancelText: "취소",
    onConfirm: null,
    onCancel: null,
  });
  const close = () => setM((s) => ({ ...s, open: false }));

  const openOk = (title, msg, after) => {
    setM({
      open: true,
      title,
      msg,
      showCancel: false,
      confirmText: "확인",
      cancelText: "취소",
      onConfirm: () => {
        close();
        after?.();
      },
      onCancel: close,
    });
  };

  const openAskGoLogin = () => {
    setM({
      open: true,
      title: "회원가입 성공",
      msg: "로그인창으로 가시겠습니까?",
      showCancel: true,
      confirmText: "이동",
      cancelText: "취소",
      onConfirm: () => {
        close();
        onGoLogin?.();
      },
      onCancel: close,
    });
  };

  const on = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") return set((s) => ({ ...s, [name]: checked }));

    let v = value;
    if (name === "id") v = v.replaceAll(" ", "");
    if (name === "phone") v = v.replace(/\D/g, "").slice(0, 11);
    if (name === "birth") v = v.replace(/\D/g, "").slice(0, 8);
    set((s) => ({ ...s, [name]: v }));
  };

  const err = useMemo(
    () => ({
      id: !f.id ? "필수 입력" : f.id.length < 4 ? "아이디 4자 이상" : "",
      pw: !f.pw ? "필수 입력" : f.pw.length < 6 ? "비번 6자 이상" : "",
      pw2: !f.pw2 ? "필수 입력" : f.pw !== f.pw2 ? "비밀번호 불일치" : "",
      email: !f.email
        ? "필수 입력"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)
        ? "이메일 형식"
        : "",
      name: !f.name ? "필수 입력" : "",
      phone: f.phone && !/^\d{10,11}$/.test(f.phone) ? "폰번호 10~11자리" : "",
      birth: f.birth && !/^\d{8}$/.test(f.birth) ? "YYYYMMDD (8자리)" : "",
    }),
    [f]
  );

  const InlineErr = ({ msg }) =>
    !submitted || !msg ? (
      <div className="errSpace" />
    ) : (
      <div className="fieldErr">{msg}</div>
    );

  const fakeRegister = () =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        Math.random() < 0.2
          ? reject({
              message: "아이디가 이미 사용 중입니다.",
              errors: { username: "중복된 아이디" },
            })
          : resolve({ ok: true });
      }, 600);
    });

  const buildReason = (data, fallback) => {
    const lines = [];
    if (data?.message) lines.push(String(data.message));
    if (data?.errors && typeof data.errors === "object") {
      for (const [k, v] of Object.entries(data.errors))
        if (v) lines.push(`${k}: ${String(v)}`);
    }
    return lines.length ? lines.join("\n") : fallback;
  };

  const saveLocal = () => {
    localStorage.setItem(
      "mock_user",
      JSON.stringify({
        id: f.id,
        pw: f.pw,
        email: f.email,
        name: f.name,
        phone: f.phone,
        birth: f.birth,
        agree: { mkt: f.mkt, sms: f.sms, mail: f.mail },
        createdAt: Date.now(),
      })
    );
  };

  const submit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.values(err).some(Boolean)) return;

    setLoading(true);
    try {
      await fakeRegister();
      saveLocal();
      setLoading(false);
      openAskGoLogin();
    } catch (data) {
      setLoading(false);
      openOk("회원가입 실패", `사유:\n${buildReason(data, "사유 확인 불가")}`);
    }
  };

  return (
    <>
      <form onSubmit={submit} className="form">
        <div className="panelTitle">회원가입</div>

        <Field
          icon="user"
          placeholder="아이디"
          name="id"
          value={f.id}
          onChange={on}
        />
        <InlineErr msg={err.id} />

        <Field
          icon="lock"
          placeholder="비밀번호"
          name="pw"
          type="password"
          value={f.pw}
          onChange={on}
        />
        <InlineErr msg={err.pw} />

        <Field
          icon="check"
          placeholder="비밀번호 확인"
          name="pw2"
          type="password"
          value={f.pw2}
          onChange={on}
        />
        <InlineErr msg={err.pw2} />

        <Field
          icon="mail"
          placeholder="이메일"
          name="email"
          value={f.email}
          onChange={on}
        />
        <InlineErr msg={err.email} />

        <Field
          icon="person"
          placeholder="이름"
          name="name"
          value={f.name}
          onChange={on}
        />
        <InlineErr msg={err.name} />

        <Field
          icon="phone"
          placeholder="휴대전화번호"
          name="phone"
          value={f.phone}
          onChange={on}
        />
        <InlineErr msg={err.phone} />

        <Field
          icon="cal"
          placeholder="생년월일"
          name="birth"
          value={f.birth}
          onChange={on}
        />
        <InlineErr msg={err.birth} />

        <div className="agreeBox">
          <label className="agreeHead">
            <input type="checkbox" name="mkt" checked={f.mkt} onChange={on} />
            <div>
              <div className="agreeTitle">
                마케팅 활용 동의 및 광고 수신 동의
              </div>
              <div className="agreeDesc">
                서비스와 관련된 신상품 소식, 이벤트 안내, 고객 혜택 등 다양한
                정보를 제공합니다.
              </div>
            </div>
          </label>

          <div className="agreeSub">
            <label className="agreeLine">
              <input type="checkbox" name="sms" checked={f.sms} onChange={on} />
              <span>SMS 수신 동의(선택)</span>
            </label>
            <label className="agreeLine">
              <input
                type="checkbox"
                name="mail"
                checked={f.mail}
                onChange={on}
              />
              <span>E-Mail 수신 동의(선택)</span>
            </label>
          </div>
        </div>

        <button className="primaryBtn" type="submit" disabled={loading}>
          {loading ? "처리중..." : "회원가입"}
        </button>

        <div className="bottomLink">
          이미 계정이 있나요?{" "}
          <button type="button" className="bottomBtn" onClick={onGoLogin}>
            로그인 &gt;
          </button>
        </div>
      </form>

      <Modal
        open={m.open}
        title={m.title}
        message={m.msg}
        showCancel={m.showCancel}
        confirmText={m.confirmText}
        cancelText={m.cancelText}
        onConfirm={m.onConfirm}
        onCancel={m.onCancel}
      />
    </>
  );
}

function Field({ icon, placeholder, type = "text", name, value, onChange }) {
  return (
    <div className="field">
      <span className="icon">{getIcon(icon)}</span>
      <input
        className="input"
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}

function getIcon(k) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24" };
  const S = (p) => (
    <svg {...common}>
      <path d={p} />
    </svg>
  );
  if (k === "user")
    return S(
      "M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5Z"
    );
  if (k === "lock")
    return S(
      "M17 10h-1V8a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7-2a2 2 0 0 1 4 0v2h-4Z"
    );
  if (k === "check") return S("M9 12.5 6.5 10 5 11.5 9 15.5 19 5.5 17.5 4Z");
  if (k === "mail")
    return S(
      "M20 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Zm0 3-8 5L4 9"
    );
  if (k === "person")
    return S("M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-7.5 9a7.5 7.5 0 0 1 15 0Z");
  if (k === "phone")
    return S(
      "M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.59a1 1 0 0 1-.25 1.03l-2.2 2.17Z"
    );
  if (k === "cal")
    return S(
      "M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2Zm14 8H3V6h18Z"
    );
  return null;
}
