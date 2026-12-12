import unittest

from build import check


class LinkTests(unittest.TestCase):
    def test_links(self):
        check({"a.html": '<a href="b.html#setup">Setup</a><img src="mark.svg">',
               "b.html": '<h1 id="setup">Setup</h1><a href="#setup">Top</a>'})

    def test_errors(self):
        for html in ('<a href="b.html">', '<a href="#wrong">', '<img src="lost.svg">',
                     '<a href="http://example.com">', '<p id="x"><p id="x">'):
            with self.subTest(html=html), self.assertRaises(ValueError):
                check({"a.html": html})
