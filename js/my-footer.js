class MyFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <style>
          @import "./css/common.css";
        </style>
        <footer>
              <div class="section fp-auto-height">
        <div class="footer">
          <div class="container">
            <p class="copyright">©COPYRIGHT 2012-2025 ALL RIGHTS RESERVED</p>
            <img class="gotop" src="./images/gotop.png" alt="" />
            <div class="nav">
              <ul>
                <li>
                  <a href="https://dajuecollection.ca/" target="_blank">
                    Shop
                  </a>
                </li>
                <li>
                  <a href="/index.php?g=portal&m=page&a=index&id=3">
                    In-Store Experience
                  </a>
                </li>
                <li>
                  <a href="/index.php?g=portal&m=page&a=index&id=23">
                    Contact Us
                  </a>
                </li>
              </ul>

              <div class="wechat">
                <i class="iconfont icon-weixin"></i>
                <img class="qrcode" src="./images/qrcode.png" alt="" />
              </div>
            </div>

            <div class="wechat mobile">
              <i class="iconfont icon-weixin"></i>
              <img class="qrcode" src="./images/qrcode.png" alt="" />
            </div>
          </div>
        </div>
      </div>
        </footer>
        `;
  }

}
customElements.define("my-footer", MyFooter);
