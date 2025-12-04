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
