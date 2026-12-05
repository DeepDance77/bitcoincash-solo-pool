import unittest
from bchcommon.units import COIN, DECIMALS, format_bch, parse_bch


class UnitsTest(unittest.TestCase):
    def test_constants_are_eight_decimals(self):
        self.assertEqual((COIN, DECIMALS), (100_000_000, 8))      # 1 BCH = 100.000.000 Satoshi (BCHN consensus/amount.h)

    def test_format(self):
        self.assertEqual(format_bch(50 * COIN), "50")
        self.assertEqual(format_bch(312_500_000), "3.125")          # Blocksubvention seit der Halbierung 2024
        self.assertEqual(format_bch(150_000_000), "1.5")
        self.assertEqual(format_bch(1), "0.00000001")
        self.assertEqual(format_bch(0), "0")
        self.assertEqual(format_bch(-225_000_000), "-2.25")

    def test_parse_roundtrip(self):
        for units in (0, 1, 99, 100, 5_000, 312_500_000, 123_456_789, 2_100_000_000_000_000):
            self.assertEqual(parse_bch(format_bch(units)), units)

    def test_parse_rejects_bad_input(self):
        for bad in ("", "abc", "1.2.3", "0.000000001", "1e6"):
            with self.assertRaises(ValueError):
                parse_bch(bad)

    def test_format_rejects_float(self):
        with self.assertRaises(TypeError):
            format_bch(1.5)


if __name__ == "__main__":
    unittest.main()
