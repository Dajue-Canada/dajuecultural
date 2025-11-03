// js/my-header.js
class MyHeader extends HTMLElement {
  connectedCallback() {
    // 1) 计算路径前缀：在 /pages/ 下用 '../'，根目录下用 './'
    const inPages = location.pathname.includes('/pages/');
    const P = inPages ? '..' : '.';              // 资源、根级文件前缀
    const page = (name) => `${P}/pages/${name}`;  // /pages/ 下的页面
    const img  = (name) => `${P}/images/${name}`; // /images/ 下的图片
    const css  = (name) => `${P}/css/${name}`;    // /css/ 下的css

    // 2) 生成 HTML
    this.innerHTML = `
      <style>
        :host { display:block; width:100%; }
        :host([overlay]) { position:absolute; top:0; left:0; z-index:1000; }
      </style>
      <link rel="stylesheet" href="${css('common.css')}">

      <header >
        <!-- PC Header -->
        <div class="header pc" >
          <div class="logo">
            <a href="${P}/index.html">
              <img class="white" src="${img('logo_white.png')}" alt=""/>
            </a>
            <a href="${P}/index.html">
              <img class="black" src="${img('logo_black.png')}" alt=""/>
            </a>
          </div>

          <div class="header-r">
            <div class="area-btn"></div>
            <ul class="nav">
              <li><a href="${P}/index.html">Home</a></li>
              <li><a href="${page('discovering-dajue.html')}">Discovering DAJUE</a></li>
              <li>
                <a href="${page('understand-dajue-culture.html')}">Understanding DAJUE</a>
                <div class="subnav-box">
                  <ul class="subnav">
                    <li><a href="${page('understand-dajue-culture.html')}">Eastern Zen</a></li>
                    <li><a href="${page('garden-art.html')}">Garden Art</a></li>
                    <li><a href="${page('creative-lifestyle.html')}">Creative Lifestyle</a></li>
                    <li><a href="${page('east-west-aesthetics.html')}">East West Aesthetics</a></li>
                    <li><a href="${page('cultural-tourism.html')}">Cultural Tourism</a></li>
                  </ul>
                </div>
              </li>
              <li><a href="${page('news.html')}">News & Updates</a></li>
              <li><a href="${page('team-development.html')}">Team Development</a></li>
              <li><a href="${page('offline.html')}">In-Store Experience</a></li>
              <li><a href="${page('contact-us.html')}">Contact Us</a></li>
              <li><a href="https://dajuecollection.ca/" target="_blank">Shop</a></li>
            </ul>

            <div class="nav-btn"></div>

            <!-- 搜索 -->
            <div class="search">
              <div class="search-btn"></div>
              <div class="searchform-box">
                <form class="searchform" action="/index.php?m=search&a=index" method="post">
                  <button type="submit"><i class="iconfont icon-sousuo"></i></button>
                  <input type="text" name="keyword" value="" id="zwnames"/>
                </form>
              </div>
            </div>

            <!-- 语言 -->
            <div class="lang">
              <div class="langinfo"><p>繁</p></div>
              <div class="langlist-box">
                <ul class="langlist">
                  <li><a href="${P}/index.html">繁</a></li>
                  <li><a href="${P}/index.html">En</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Mobile Header -->
        <div class="header mobile">
          <div class="header-l">
            <div class="area-btn"></div>
            <ul class="nav">
              <li><a href="${P}/index.html"><p>Home</p></a></li>
              <li><a href="${page('discovering-dajue.html')}"><p>Discovering DAJUE</p></a></li>
              <li>
                <p>Understanding DAJUE</p>
                <div class="subnav-box">
                  <ul class="subnav">
                    <li><a href="${page('understand-dajue-culture.html')}">Eastern Zen</a></li>
                    <li><a href="${page('garden-art.html')}">Garden Art</a></li>
                    <li><a href="${page('creative-lifestyle.html')}">Creative Lifestyle</a></li>
                    <li><a href="${page('east-west-aesthetics.html')}">East West Aesthetics</a></li>
                    <li><a href="${page('cultural-tourism.html')}">Cultural Tourism</a></li>
                  </ul>
                </div>
              </li>
              <li><a href="${page('news.html')}"><p>News & Updates</p></a></li>
              <li><a href="${page('team-development.html')}"><p>Team Development</p></a></li>
              <li><a href="${page('offline.html')}"><p>In-Store Experience</p></a></li>
              <li><a href="${page('contact-us.html')}"><p>Contact Us</p></a></li>
              <li><a href="https://dajuecollection.ca/" target="_blank"><p>Shop</p></a></li>
              <li>
                <p>Language</p>
                <div class="subnav-box">
                  <ul class="subnav language">
                    <li><a href="${P}/index.html">繁體中文</a></li>
                    <li><a href="${P}/index.html">English</a></li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>

          <div class="logo">
            <a href="${P}/index.html"><img class="white" src="${img('logo_white.png')}" alt=""/></a>
            <a href="${P}/index.html"><img class="black" src="${img('logo_black.png')}" alt=""/></a>
          </div>

          <div class="search">
            <div class="search-btn"></div>
            <div class="searchform-box">
              <form class="searchform" action="" method="post">
                <i class="iconfont icon-sousuo"></i>
                <input type="text" name="keyword" value="" id="zwnames"/>
              </form>
            </div>
          </div>
        </div>
      </header>
    `;

    // 3) 事件绑定（原生）
    this._bindEvents();
  }

  _bindEvents() {
    // PC：右侧容器显示/隐藏
    const headerR = this.querySelector('.header .header-r');
    this.querySelectorAll('.header .nav-btn, .header .area-btn')
      .forEach(btn => btn.addEventListener('click', () => {
        headerR.classList.toggle('active');
      }));

    // Mobile：抽屉
    const mobileHeaderL = this.querySelector('.header.mobile .header-l');
    this.querySelector('.header.mobile .area-btn')
      ?.addEventListener('click', () => {
        mobileHeaderL.classList.toggle('active');
      });

    // Mobile：二级菜单展开收起（手风琴）
    this.querySelectorAll('.header.mobile .nav>li>p')
      .forEach(p => p.addEventListener('click', (e) => {
        this.querySelectorAll('.header.mobile .nav>li .subnav-box')
          .forEach(box => box.classList.remove('active'));
        e.currentTarget.parentElement.querySelector('.subnav-box')
          ?.classList.add('active');
      }));

    // Mobile：搜索
    const mobileSearch = this.querySelector('.header.mobile .search');
    this.querySelector('.header.mobile .search-btn')
      ?.addEventListener('click', () => {
        mobileSearch.classList.toggle('active');
      });
  }
}

customElements.define('my-header', MyHeader);
