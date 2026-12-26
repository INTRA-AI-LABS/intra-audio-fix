import Cocoa
import SafariServices
import WebKit

let extensionBundleIdentifier = "pl.intraai.audiofix.extension"

class ViewController: NSViewController, WKNavigationDelegate, WKScriptMessageHandler {

    @IBOutlet var webView: WKWebView!

    override func viewDidLoad() {
        super.viewDidLoad()
        webView.navigationDelegate = self
        webView.configuration.userContentController.add(self, name: "controller")

        guard let url = Bundle.main.url(forResource: "Main", withExtension: "html"),
              let resources = Bundle.main.resourceURL else { return }

        webView.loadFileURL(url, allowingReadAccessTo: resources)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        refreshState()
    }

    func refreshState() {
        SFSafariExtensionManager.getStateOfSafariExtension(
            withIdentifier: extensionBundleIdentifier
        ) { state, error in
            DispatchQueue.main.async {
                let status = state.map { $0.isEnabled ? "on" : "off" } ?? "unknown"
                self.webView.evaluateJavaScript("setStatus('\(status)')")
            }
        }
    }

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard let action = message.body as? String else { return }

        if action == "refresh" {
            refreshState()
            return
        }

        guard action == "open-preferences" else { return }

        SFSafariApplication.showPreferencesForExtension(
            withIdentifier: extensionBundleIdentifier
        ) { error in
            DispatchQueue.main.async {
                if let error = error {
                    let alert = NSAlert(error: error)
                    alert.runModal()
                }
                self.refreshState()
            }
        }
    }
}
