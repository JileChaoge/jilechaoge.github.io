"use strict";

const root = document.documentElement;
const toggle = document.getElementById("lang-toggle");
const translations = document.querySelectorAll("span[lang]");
const navigation = document.querySelector(".nav");
const portrait = document.querySelector(".portrait");
const mongolianName = document.querySelector(".mongolian-name");

function setLanguage(language) {
  const chinese = language === "zh-CN";
  root.lang = language;

  for (const text of translations) {
    text.hidden = text.lang !== language;
  }

  document.title = chinese ? "朝格吉乐的个人主页" : "Jile Chaoge's Homepage";
  navigation.setAttribute("aria-label", chinese ? "栏目导航" : "Sections");
  portrait.alt = chinese ? "朝格吉乐的照片" : "Profile photo of Jile Chaoge";
  mongolianName.alt = chinese ? "传统蒙古文姓名" : "Traditional Mongolian name";
  toggle.lang = chinese ? "en" : "zh-CN";
  toggle.textContent = chinese ? "EN" : "中文";
  toggle.setAttribute("aria-label", chinese ? "Switch to English" : "切换为中文");
}

toggle.addEventListener("click", () => {
  setLanguage(root.lang === "en" ? "zh-CN" : "en");
});

setLanguage(root.lang);
toggle.hidden = false;
