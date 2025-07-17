// 简单的邮件发送服务（演示版本）
// 在生产环境中，您应该使用专业的邮件服务如SendGrid、AWS SES、Nodemailer等

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(options: EmailOptions): Promise<boolean> {
  try {
    // 这里应该集成真实的邮件服务
    // 为了演示，我们只是打印邮件内容到控制台
    console.log('=== 邮件发送 ===');
    console.log('收件人:', options.to);
    console.log('主题:', options.subject);
    console.log('内容:', options.html);
    console.log('================');
    
    // 模拟发送延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return true;
  } catch (error) {
    console.error('邮件发送失败:', error);
    return false;
  }
}

export function generateVerificationEmail(to: string, code: string) {
  return {
    to,
    subject: 'NIS 论坛登录验证码',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #007bff;">NIS 国际学校论坛</h2>
        <p>您好！</p>
        <p>您的登录验证码是：</p>
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 8px; margin: 20px 0;">
          <h1 style="color: #007bff; font-size: 32px; margin: 0; letter-spacing: 5px;">${code}</h1>
        </div>
        <p>验证码有效期为5分钟，请尽快使用。</p>
        <p>如果这不是您的操作，请忽略此邮件。</p>
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
        <p style="color: #666; font-size: 12px;">
          此邮件由系统自动发送，请勿回复。
        </p>
      </div>
    `,
    text: `您的登录验证码是：${code}，有效期5分钟。`
  };
}

// 存储验证码的简单内存存储（生产环境应该使用Redis）
const verificationCodes = new Map<string, { code: string; expires: number }>();

// 验证验证码的函数（供其他API使用）
export function verifyCode(email: string, code: string): boolean {
  const stored = verificationCodes.get(email);
  if (!stored) return false;
  
  if (Date.now() > stored.expires) {
    verificationCodes.delete(email);
    return false;
  }
  
  if (stored.code === code) {
    verificationCodes.delete(email);
    return true;
  }
  
  return false;
}

// 存储验证码的函数
export function storeVerificationCode(email: string, code: string): void {
  const expires = Date.now() + 5 * 60 * 1000; // 5分钟过期
  verificationCodes.set(email, { code, expires });
} 