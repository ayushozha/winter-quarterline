from playwright.sync_api import expect

def run(p,narrow,snap,out):
    q=p.locator
    def shot(n):
        p.evaluate("scrollTo(0,0)")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        snap("step"+str(n))
    expect(q("header strong")).to_have_text("Quarterline")
    expect(q('.bar')).to_have_count(8)
    expect(q('.current')).to_contain_text('145,456')
    shot(1)
    q('#month').select_option('04')
    expect(q('#story')).to_contain_text('April')
    shot(2)
    q('#year').select_option('2025')
    expect(q('.baseline')).to_contain_text('2025')
    shot(3)
    q('#reset').click()
    expect(q('#headline')).to_contain_text('24.9')
    q('summary').click()
    expect(q('details a')).to_be_visible()
