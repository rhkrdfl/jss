// 定义 DomN 类，用于操作 DOM 元素
class DomN {
	constructor(selector) {
		// 检查选择器是否为空
		if (!selector) {
			console.warn('选择器不能为空');
		}

		// 如果选择器以 # 开头，使用 getElementById 获取元素
		if (selector.startsWith('#')) {
			const id = selector.slice(1); // 去掉开头的 #
			this.element = document.getElementById(id);
		} else {
			// 否则使用 querySelector 查找元素
			this.element = document.querySelector(selector);
		}

		// 如果未找到对应的 DOM 元素，抛出错误
		if (!this.element) {
			console.warn(`未找到选择器对应的元素: ${selector}`);
		}
	}
}

// 在原型链上定义属性，提供对 DOM 元素的操作方法
Object.defineProperties(DomN.prototype, {
	// 获取或设置第一个子节点的内容
	html: {
		get: function() {
			return this.element.firstChild ? this.element.firstChild.textContent : '';
		},
		set: function(value) {
			this.element.insertAdjacentHTML('afterbegin', value); // 在元素内部开头插入 HTML
		},
	},

	// 获取或设置最后一个子节点的内容
	htmlz: {
		get: function() {
			return this.element.lastChild ? this.element.lastChild.textContent : '';
		},
		set: function(value) {
			this.element.insertAdjacentHTML('beforeend', value); // 在元素内部末尾插入 HTML
		},
	},

	// 获取或设置前一个兄弟元素的内容
	htmla: {
		get: function() {
			const previousSibling = this.element.previousElementSibling;
			return previousSibling ? previousSibling.outerHTML : ''; // 返回前一个兄弟元素的完整 HTML
		},
		set: function(value) {
			this.element.insertAdjacentHTML('beforebegin', value); // 在当前元素之前插入 HTML
		},
	},

	// 获取或设置下一个兄弟元素的内容
	htmly: {
		get: function() {
			const nextSibling = this.element.nextElementSibling;
			return nextSibling ? nextSibling.outerHTML : ''; // 返回下一个兄弟元素的完整 HTML
		},
		set: function(value) {
			this.element.insertAdjacentHTML('afterend', value); // 在当前元素之后插入 HTML
		},
	},

	// 获取或设置下一个兄弟元素的实例
	htmln: {
		get: function() {
			const nextElement = this.element.nextElementSibling;
			return nextElement ? new DomN(nextElement) : null; // 返回下一个兄弟元素的 DomN 实例
		},
		set: function(value, tag = 'div') {
			let nextElement = this.element.nextElementSibling;
			if (!nextElement) {
				// 如果没有下一个兄弟元素，创建一个新的标签并插入
				nextElement = document.createElement(tag);
				this.element.parentNode.insertBefore(nextElement, this.element.nextSibling);
			}
			new DomN(nextElement).html = value; // 设置下一个兄弟元素的内容
		},
	},

	// 获取或设置上一个兄弟元素的实例
	htmls: {
		get: function() {
			const prevElement = this.element.previousElementSibling;
			return prevElement ? new DomN(prevElement) : null; // 返回上一个兄弟元素的 DomN 实例
		},
		set: function(value, tag = 'div') {
			let prevElement = this.element.previousElementSibling;
			if (!prevElement) {
				// 如果没有上一个兄弟元素，创建一个新的标签并插入
				prevElement = document.createElement(tag);
				this.element.parentNode.insertBefore(prevElement, this.element);
			}
			new DomN(prevElement).html = value; // 设置上一个兄弟元素的内容
		},
	},

	// 获取或设置文本内容
	text: {
		get: function() {
			return this.element.textContent; // 获取元素的文本内容
		},
		set: function(value) {
			this.element.textContent = value; // 设置元素的文本内容
		},
	},

	// 获取或设置表单元素的值
	val: {
		get: function() {
			return this.element.value; // 获取表单元素的值
		},
		set: function(value) {
			this.element.value = value; // 设置表单元素的值
		},
	},

	// 获取元素的宽度（不包括滚动条）
	width: {
		get: function() {
			return this.element.clientWidth; // 获取元素的宽度
		},
	},

	// 获取元素的高度（不包括滚动条）
	height: {
		get: function() {
			return this.element.clientHeight; // 获取元素的高度
		},
	},

	// 获取或设置元素的水平位置
	x: {
		get: function() {
			return this.element.getBoundingClientRect().left; // 获取元素相对于视口的左侧位置
		},
		set: function(value) {
			this.element.style.left = `${value}px`; // 设置元素的 left 样式
		},
	},

	// 获取或设置元素的垂直位置
	y: {
		get: function() {
			return this.element.getBoundingClientRect().top; // 获取元素相对于视口的顶部位置
		},
		set: function(value) {
			this.element.style.top = `${value}px`; // 设置元素的 top 样式
		},
	},

	// 获取或设置元素的右边位置
	r: {
		get: function() {
			return this.element.getBoundingClientRect().right; // 获取元素相对于视口的右侧位置
		},
		set: function(value) {
			const currentWidth = this.element.offsetWidth;
			this.element.style.left = `${value - currentWidth}px`; // 调整 left 样式以实现右边定位
		},
	},

	// 获取或设置元素的宽度（包括边框）
	w: {
		get: function() {
			return this.element.offsetWidth; // 获取元素的总宽度
		},
		set: function(value) {
			this.element.style.width = `${value}px`; // 设置元素的宽度
		},
	},

	// 获取或设置元素的高度（包括边框）
	h: {
		get: function() {
			return this.element.offsetHeight; // 获取元素的总高度
		},
		set: function(value) {
			this.element.style.height = `${value}px`; // 设置元素的高度
		},
	},
});

// 管理 CSS 样式
DomN.prototype.css = function(property, value) {
	if (typeof property === 'string' && value === undefined) {
		// 获取单个样式属性值
		return window.getComputedStyle(this.element)[property];
	} else if (typeof property === 'string' && value !== undefined) {
		// 设置单个样式属性值
		this.element.style[property] = value;
	} else if (typeof property === 'object') {
		// 批量设置内联样式
		Object.assign(this.element.style, property);
	}
	return this; // 支持链式调用
};

// 缓存标准元素样式
const standardElementCache = {};

// 获取与默认样式不同的样式
DomN.prototype.cssChanged = function() {
	const element = this.element; // 当前元素
	const currentStyles = window.getComputedStyle(element); // 获取当前元素的计算样式
	const tagName = element.tagName.toLowerCase(); // 获取元素标签名

	// 如果缓存中没有该标签的标准样式，则创建并缓存
	if (!standardElementCache[tagName]) {
		const standardElement = document.createElement(tagName); // 创建一个临时的标准元素
		document.body.appendChild(standardElement); // 将其添加到文档中以获取其默认样式
		standardElementCache[tagName] = window.getComputedStyle(standardElement);
		document.body.removeChild(standardElement); // 移除临时元素
	}

	const standardStyles = standardElementCache[tagName]; // 获取缓存的标准样式

	// 使用 reduce 方法找出当前样式与标准样式的差异
	return Array.from(currentStyles).reduce((diffObj, property) => {
		const currentVal = currentStyles.getPropertyValue(property).trim(); // 当前样式值
		const standardVal = standardStyles.getPropertyValue(property).trim(); // 标准样式值

		// 如果当前样式值与标准样式值不同，则记录差异
		if (currentVal !== standardVal) {
			diffObj[property] = {
				currentVal,
				standardVal,
			};
		}
		return diffObj;
	}, {});
};

// 管理元素属性
DomN.prototype.attr = function(name, value) {
	if (typeof name === 'string' && value === undefined) {
		// 获取单个属性值
		return this.element.getAttribute(name);
	} else if (typeof name === 'string' && value !== undefined) {
		// 设置单个属性值
		this.element.setAttribute(name, value);
	} else if (typeof name === 'object') {
		// 批量设置属性
		Object.entries(name).forEach(([k, v]) => this.element.setAttribute(k, v));
	}
	return this; // 支持链式调用
};

// 获取所有属性对象
DomN.prototype.attrAll = function() {
	return Array.from(this.element.attributes).reduce((obj, attr) => {
		obj[attr.name] = attr.value; // 将每个属性名和值存储到对象中
		return obj;
	}, {});
};

// 添加事件监听器
DomN.prototype.e = function(eventType, callback) {
	this.element.addEventListener(eventType, callback); // 绑定事件监听器
	return this; // 支持链式调用
};

// 加载远程 HTML 并插入到当前元素中
DomN.prototype.mod = async

function(url) {
	try {
		const response = await fetch(url, {
			method: 'GET',
			credentials: 'include',
		});
		if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

		const html = await response.text();
		this.element.innerHTML = html; // 插入HTML内容

		const parser = new DOMParser();
		const doc = parser.parseFromString(html, 'text/html');
		const scripts = doc.querySelectorAll('script');
		const fragment = document.createDocumentFragment();

		for (const script of scripts) {
			const newScript = document.createElement('script');
			// 复制所有属性
			Array.from(script.attributes).forEach(attr =>
				newScript.setAttribute(attr.name, attr.value)
			);

			if (script.src) { // 外部脚本
				await new Promise((resolve, reject) => {
					newScript.onload = resolve;
					newScript.onerror = () => reject(new Error(`Failed to load script: ${script.src}`));
					fragment.appendChild(newScript);
				});
			} else { // 内联脚本
				newScript.textContent = script.textContent;
				fragment.appendChild(newScript);
			}
		}
		// 将所有脚本插入到当前元素末尾
		this.element.appendChild(fragment);

	} catch (error) {
		console.error('请求或脚本加载失败:', error);
		// 可选：在元素中显示错误信息
		this.element.innerHTML = `<div style="color: red;">加载失败: ${error.message}</div>`;
	}
	return this; // 支持链式调用
};

// 从 URL 哈希部分提取指定参数的值
DomN.prototype.urlVal = function(paramName) {
	const hash = window.location.hash.substring(1); // 获取 URL 的哈希部分
	if (!hash) return null; // 没有哈希部分时返回 null
	const params = new URLSearchParams(hash.split('?')[1]); // 提取查询参数
	return params.get(paramName); // 获取指定参数的值
};

// 从 URL 哈希部分提取路径部分
DomN.prototype.urlsHome = function() {
	const hash = window.location.hash.substring(1); // 获取 URL 的哈希部分
	if (!hash) return '没有查询到'; // 没有哈希部分时返回默认值
	const index = hash.indexOf('?'); // 查找问号的位置
	if (index !== -1) {
		return hash.substring(0, index); // 返回问号前的路径部分
	} else {
		return '没有查询到';
	}
};



// 创建全局快捷函数
const $ = (selector) => new DomN(selector);


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ POST

/* GET请求 */
const $get = (url, params, onSuccess, onError) => {
	const urlObj = new URL(url, window.location.origin);

	// 处理查询参数
	if (params) {
		Object.entries(params).forEach(([k, v]) => {
			if (v != null) urlObj.searchParams.append(k, String(v));
		});
	}

	return fetch(urlObj.toString(), {
			method: 'GET',
			credentials: 'include'
		})
		.then(response => {
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			return response.json().catch(() => ({}));
		})
		.then(data => {
			onSuccess ? .(data);
			return data;
		})
		.catch(error => {
			onError ? .(error);
			throw error;
		});
};

/* POST请求 */
const $post = (url, data, params, onSuccess, onError) => {
	const urlObj = new URL(url, window.location.origin);

	// 处理查询参数
	if (params) {
		Object.entries(params).forEach(([k, v]) => {
			if (v != null) urlObj.searchParams.append(k, String(v));
		});
	}

	return fetch(urlObj.toString(), {
			method: 'POST',
			credentials: 'include',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(data)
		})
		.then(response => {
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			return response.json().catch(() => ({}));
		})
		.then(data => {
			onSuccess ? .(data);
			return data;
		})
		.catch(error => {
			onError ? .(error);
			throw error;
		});
};

/* PUT请求 */
const $put = (url, data, params, onSuccess, onError) => {
	const urlObj = new URL(url, window.location.origin);

	// 处理查询参数
	if (params) {
		Object.entries(params).forEach(([k, v]) => {
			if (v != null) urlObj.searchParams.append(k, String(v));
		});
	}

	return fetch(urlObj.toString(), {
			method: 'PUT',
			credentials: 'include',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(data)
		})
		.then(response => {
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			return response.json().catch(() => ({}));
		})
		.then(data => {
			onSuccess ? .(data);
			return data;
		})
		.catch(error => {
			onError ? .(error);
			throw error;
		});
};

/* DELETE请求 */
const $delete = (url, params, onSuccess, onError) => {
	const urlObj = new URL(url, window.location.origin);

	// 处理查询参数
	if (params) {
		Object.entries(params).forEach(([k, v]) => {
			if (v != null) urlObj.searchParams.append(k, String(v));
		});
	}

	return fetch(urlObj.toString(), {
			method: 'DELETE',
			credentials: 'include'
		})
		.then(response => {
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			return response.json().catch(() => ({}));
		})
		.then(data => {
			onSuccess ? .(data);
			return data;
		})
		.catch(error => {
			onError ? .(error);
			throw error;
		});
};

/* 对外暴露的API方法

$get("http://..../?abc=123&BB=456").then(data => console.log('保持原参数:', data));
$post('http://127.0.0.1/us/', 
  { name: root , pw: 123}, // 请求体数据
  data => console.log('请求成功:', data),
  error => console.error('请求失败:', error)
...


// GET请求（保留URL原有参数）
$get("http://..../?abc=123", { page: 2 })
  .then(data => console.log('GET成功:', data))
  .catch(err => console.error('GET失败:', err));

// POST请求（带请求体和参数）
$post('/api/submit', 
  { username: 'root', password: '123' }, // 请求体
  { token: 'abc123' }, // URL参数
  data => console.log('POST成功:', data), // 成功回调
  err => console.error('POST失败:', err) // 失败回调
);

// PUT请求（带查询参数）
$put('/api/resource/123', 
  { status: 'active' }, // 请求体
  { version: 2 }, // URL参数
  () => console.log('PUT成功') // 成功回调
);

// DELETE请求（带查询参数）
$delete('/api/resource/123', 
  { force: true }, // URL参数
  null, // 无成功回调
  err => console.error('DELETE失败:', err) // 失败回调
);


事件绑定
模块动态加载
GET POST 请求

元素赋值json

数组表格、分页

时间操作
字符串操作
文件操作
上传文件待更新
*/
//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++