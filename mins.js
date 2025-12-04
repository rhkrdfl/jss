class DomN {
	constructor(selector) {
		if (!selector) {
			console.warn('选择器不能空');
		}
		if (selector.startsWith('#')) {
			const id = selector.slice(1);
			this.element = document.getElementById(id);
		} else {
			this.element = document.querySelector(selector);
		}
		if (!this.element) {
			console.warn(`查无元素: ${selector}`);
		}
	}
}
Object.defineProperties(DomN.prototype, {
	html: {
		get: function() {
			return this.element.firstChild ? this.element.firstChild.textContent : '';
		},
		set: function(value) {
			this.element.insertAdjacentHTML('afterbegin', value); 
		},
	},
	htmlz: {
		get: function() {
			return this.element.lastChild ? this.element.lastChild.textContent : '';
		},
		set: function(value) {
			this.element.insertAdjacentHTML('beforeend', value); 
		},
	},
	htmla: {
		get: function() {
			const previousSibling = this.element.previousElementSibling;
			return previousSibling ? previousSibling.outerHTML : '';
		},
		set: function(value) {
			this.element.insertAdjacentHTML('beforebegin', value);
		},
	},
	htmly: {
		get: function() {
			const nextSibling = this.element.nextElementSibling;
			return nextSibling ? nextSibling.outerHTML : ''; 
		},
		set: function(value) {
			this.element.insertAdjacentHTML('afterend', value);
		},
	},
	htmln: {
		get: function() {
			const nextElement = this.element.nextElementSibling;
			return nextElement ? new DomN(nextElement) : null;
		},
		set: function(value, tag = 'div') {
			let nextElement = this.element.nextElementSibling;
			if (!nextElement) {
				nextElement = document.createElement(tag);
				this.element.parentNode.insertBefore(nextElement, this.element.nextSibling);
			}
			nextElement.innerHTML = value;
		},
	},
	htmls: {
		get: function() {
			const prevElement = this.element.previousElementSibling;
			return prevElement ? new DomN(prevElement) : null;
		},
		set: function(value, tag = 'div') {
			let prevElement = this.element.previousElementSibling;
			if (!prevElement) {
				prevElement = document.createElement(tag);
				this.element.parentNode.insertBefore(prevElement, this.element);
			}
			prevElement.innerHTML = value;
		},
	},
	text: {
		get: function() {
			return this.element.textContent;
		},
		set: function(value) {
			this.element.textContent = value;
		},
	},
	val: {
		get: function() {
			return this.element.value;
		},
		set: function(value) {
			this.element.value = value;
		},
	},
	width: {
		get: function() {
			return this.element.clientWidth;
		},
	},
	height: {
		get: function() {
			return this.element.clientHeight;
		},
	},
	getBoundingRect() {
		return this.element.getBoundingClientRect();
	},
	x: {
		get: function() {
			return this.getBoundingRect().left;
		},
		set: function(value) {
			this.element.style.left = `${value}px`;
		},
	},
	y: {
		get: function() {
			return this.getBoundingRect().top;
		},
		set: function(value) {
			this.element.style.top = `${value}px`;
		},
	},
	r: {
		get: function() {
			return this.getBoundingRect().right;
		},
		set: function(value) {
			const currentWidth = this.element.offsetWidth;
			this.element.style.left = `${value - currentWidth}px`;
		},
	},
	w: {
		get: function() {
			return this.element.offsetWidth;
		},
		set: function(value) {
			this.element.style.width = `${value}px`;
		},
	},
	h: {
		get: function() {
			return this.element.offsetHeight;
		},
		set: function(value) {
			this.element.style.height = `${value}px`;
		},
	},
});
DomN.prototype.css = function(property, value) {
	if (typeof property === 'string' && value === undefined) {
		return window.getComputedStyle(this.element)[property];
	} else if (typeof property === 'string' && value !== undefined) {
		this.element.style[property] = value;
	} else if (typeof property === 'object') {
		Object.assign(this.element.style, property);
	}
	return this;
};
const standardElementCache = {};
DomN.prototype.cssChanged = function() {
	const element = this.element; // 当前元素
	const currentStyles = window.getComputedStyle(element);
	const tagName = element.tagName.toLowerCase();
	if (!standardElementCache[tagName]) {
		const standardElement = document.createElement(tagName);
		document.body.appendChild(standardElement);
		standardElementCache[tagName] = window.getComputedStyle(standardElement);
		document.body.removeChild(standardElement);
	}
	const standardStyles = standardElementCache[tagName];
	return Array.from(currentStyles).reduce((diffObj, property) => {
		const currentVal = currentStyles.getPropertyValue(property).trim();
		const standardVal = standardStyles.getPropertyValue(property).trim();
		if (currentVal !== standardVal) {
			diffObj[property] = {
				currentVal,
				standardVal,
			};
		}
		return diffObj;
	}, {});
};
DomN.prototype.attr = function(name, value) {
	if (typeof name === 'string' && value === undefined) {
		return this.element.getAttribute(name);
	} else if (typeof name === 'string' && value !== undefined) {
		this.element.setAttribute(name, value);
	} else if (typeof name === 'object') {
		Object.entries(name).forEach(([k, v]) => this.element.setAttribute(k, v));
	}
	return this;
};
DomN.prototype.attrAll = function() {
	return Array.from(this.element.attributes).reduce((obj, attr) => {
		obj[attr.name] = attr.value;
		return obj;
	}, {});
};
DomN.prototype.e = function(eventType, callback) {
	this.element.addEventListener(eventType, callback);
	return this;
};
DomN.prototype.mod = async

function(url) {
	try {
		const response = await fetch(url, {
			method: 'GET',
			credentials: 'include',
		});
		if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

		const html = await response.text();
		this.element.innerHTML = html;

		const parser = new DOMParser();
		const doc = parser.parseFromString(html, 'text/html');
		const scripts = doc.querySelectorAll('script');
		const fragment = document.createDocumentFragment();

		for (const script of scripts) {
			const newScript = document.createElement('script');
			Array.from(script.attributes).forEach(attr =>
				newScript.setAttribute(attr.name, attr.value)
			);

			if (script.src) {
				await new Promise((resolve, reject) => {
					newScript.onload = resolve;
					newScript.onerror = () => reject(new Error(`Failed to load script: ${script.src}`));
					fragment.appendChild(newScript);
				});
			} else {
				newScript.textContent = script.textContent;
				fragment.appendChild(newScript);
			}
		}
		this.element.appendChild(fragment);

	} catch (error) {
		console.error('加载失败:', error);
		this.element.innerHTML = `<div style="color: red;">加载失败: ${error.message}</div>`;
	}
	return this; 
};
DomN.prototype.urlVal = function(paramName) {
	const hash = window.location.hash.substring(1);
	if (!hash) return null; 
	const params = new URLSearchParams(hash.split('?')[1]);
	return params.get(paramName);
};
DomN.prototype.urlsHome = function() {
	const hash = window.location.hash.substring(1);
	if (!hash) return '没有查询到';
	const index = hash.indexOf('?');
	if (index !== -1) {
		return hash.substring(0, index);
	} else {
		return '没有查询到';
	}
};
const $ = (selector) => new DomN(selector);

const $get = (url, params, onSuccess, onError) => {
	const urlObj = new URL(url, window.location.origin);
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
const $post = (url, data, params, onSuccess, onError) => {
	const urlObj = new URL(url, window.location.origin);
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