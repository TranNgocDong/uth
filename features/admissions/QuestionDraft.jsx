"use client";

import { CONTACTS } from "@/config/contacts";
import { useRef, useState } from "react";
import { ArrowUpRight, Copy } from "lucide-react";

const recipient = CONTACTS.admissionsEmail;
const subject = "Hỏi về tuyển sinh";

export default function QuestionDraft() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState("");
  const preview = useRef(null);
  const body = [
    "Kính gửi Trung tâm Tư vấn – Tuyển sinh UTH,",
    "",
    question.trim(),
    "",
    "Trân trọng,",
    name.trim(),
    phone.trim(),
  ]
    .join("\r\n")
    .trimEnd();

  function edit(event, update) {
    const { value, required } = event.target;
    event.target.setCustomValidity(
      required && value && !value.trim() ? "Vui lòng nhập nội dung." : "",
    );
    setStatus("");
    update(value);
  }

  function openEmail(event) {
    event.preventDefault();
    window.location.href =
      "mailto:" +
      recipient +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  }

  async function copyBody() {
    try {
      await navigator.clipboard.writeText(body);
      setStatus("Đã sao chép nội dung thư.");
    } catch {
      preview.current.focus();
      preview.current.select();
      setStatus("Nội dung đã được chọn. Dùng lệnh Sao chép trên thiết bị.");
    }
  }

  return (
    <section id="soan-thu" aria-labelledby="question-title">
      <form className="question-draft" onSubmit={openEmail}>
        <div className="question-fields">
          <h2 className="font-headline" id="question-title">
            Câu hỏi của bạn
          </h2>
          <label>
            Họ và tên
            <input
              className="field"
              autoComplete="name"
              maxLength={100}
              value={name}
              onChange={(e) => edit(e, setName)}
              required
            />
          </label>
          <label>
            Số điện thoại <span>(không bắt buộc)</span>
            <input
              className="field"
              type="tel"
              autoComplete="tel"
              maxLength={28}
              value={phone}
              onChange={(e) => edit(e, setPhone)}
            />
          </label>
          <label>
            Câu hỏi tuyển sinh
            <textarea
              className="field"
              rows={5}
              placeholder="Bạn quan tâm đến ngành học nào và cần UTH giải đáp điều gì?"
              value={question}
              onChange={(e) => edit(e, setQuestion)}
              required
            />
          </label>
          <p id="question-help">
            Thư chỉ được tạo trên thiết bị của bạn. Bạn xem lại và tự gửi trong
            ứng dụng email.
          </p>
          <button
            type="submit"
            className="primary"
            aria-describedby="question-help"
          >
            Mở ứng dụng email <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="question-preview">
          <h3 className="eyebrow">Xem trước thư</h3>
          <dl>
            <dt>Đến</dt>
            <dd>
              <a href={"mailto:" + recipient}>{recipient}</a>
            </dd>
            <dt>Chủ đề</dt>
            <dd>{subject}</dd>
          </dl>
          <textarea
            ref={preview}
            aria-label="Nội dung thư nháp"
            rows={8}
            readOnly
            value={body}
            data-lenis-prevent=""
          />
          <button type="button" onClick={copyBody} disabled={!question.trim()}>
            <Copy size={16} aria-hidden="true" /> Sao chép nội dung
          </button>
          <p role="status">
            {status ||
              "Nếu ứng dụng email không mở, hãy sao chép nội dung vào hộp thư của bạn."}
          </p>
        </div>
      </form>
    </section>
  );
}
