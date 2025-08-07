const Base_URL = import.meta.env.MODE === 'development' ? "http://localhost:5001/api" : '/api' 
export const apiRequest = async (path,options = {},config = {}) => {
    const { baseURL = Base_URL,Timeout = 8000,retries = 0} = config
    
    let url = `${baseURL}${path}`
    let lastError;
    
    for(let attempt = 1; attempt <= retries + 1;attempt++){
        
        try {
            // 1. Tạo timeout Abort Controller
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(),Timeout)

            // 2. Gọi Api
            const res = await fetch(url,{
                ...options,
                signal:controller.signal
            })

            clearTimeout(timer);

            // 3. Thử Lấy json từ res
            let data = null
            try{
                data = await res.json();
            } catch {
                data = null;
            }

            // 4. Kiểm tra nếu status không ỏn định
            
            if(!res.ok) {
                const msg = data?.msg || `Api request failed: [${res.status}]`
                throw new Error(msg)
            }

            // 5. Trả về kết quả

            return data

        } catch (err) {
            lastError = err;

            // Kiểm tra là lỗi Timeout hay Api
            if(err.name === 'AbortError') {
                console.error(`[apiRequest] Timeout sau ${Timeout}ms: ${url}`)
            } else {
                console.error(`[apiRequest] Lỗi khi gọi API: ${url}`,err.message)
            } 

            // Nếu còn lượt retry thì thử lại
            if(attempt <= retries){
                console.warn(`[apiRequest] thử lại lần thứ ${attempt}/${retries}`)
                continue
            }

            // Ném lõi nếu hết lần retry
            throw lastError;
        }
    }
}
