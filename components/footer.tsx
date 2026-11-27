export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t py-8 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-muted-foreground">© {year} Shreepad Avhad. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
