import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-6">
          <h3 className="text-2xl font-bold">여행 가이드 서비스</h3>
          <p className="text-muted-foreground max-w-md mx-auto">디지털 노마드를 위한 완벽한 도시 찾기</p>
          
          {/* 문의하기 섹션 */}
          <div className="bg-background/50 rounded-lg p-6 max-w-2xl mx-auto">
            <h4 className="text-lg font-semibold mb-4">문의하기</h4>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="mailto:contact@travelguide.com" 
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>contact@travelguide.com</span>
              </a>
              <a 
                href="tel:+82-2-1234-5678" 
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>+82-2-1234-5678</span>
              </a>
            </div>
            <div className="flex items-center justify-center gap-2 mt-3 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>서울특별시 강남구 테헤란로 123</span>
            </div>
          </div>

          <div className="flex gap-4 justify-center pt-4">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Twitter">
              Twitter
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Email">
              Email
            </a>
          </div>
          <p className="text-sm text-muted-foreground pt-4">© 2025 여행 가이드 서비스. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
