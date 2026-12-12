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

    def test_rustdoc_requires_the_method(self):
        from pathlib import Path
        from tempfile import TemporaryDirectory

        with TemporaryDirectory() as directory:
            root = Path(directory)
            item = root / "vitreon" / "struct.Database.html"
            item.parent.mkdir()
            pages = {"a.html": '<a href="../vitreon/struct.Database.html#method.create">'}
            item.write_text('<h2 id="method.open">')
            with self.assertRaises(ValueError):
                check(pages, root)
            item.write_text('<h2 id="method.create">')
            check(pages, root)

    def test_release_links_pin_the_version(self):
        from unittest.mock import patch
        from build import api_links

        with patch("build.DOCS_RS_VERSION", "1.2.3"):
            self.assertEqual(api_links(None)["create"],
                             "https://docs.rs/vitreon/1.2.3/vitreon/struct.Database.html#method.create")
