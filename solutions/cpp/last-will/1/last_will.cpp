// Enter your code below the lines of the families' information

// Secret knowledge of the Zhang family:
namespace zhang {
int bank_number_part(int secret_modifier) {
    int zhang_part{8'541};
    return (zhang_part * secret_modifier) % 10000;
}
namespace red {
int code_fragment() { return 512; }
}  // namespace red
namespace blue {
int code_fragment() { return 677; }
}  // namespace blue
}  // namespace zhang

// Secret knowledge of the Khan family:
namespace khan {
int bank_number_part(int secret_modifier) {
    int khan_part{4'142};
    return (khan_part * secret_modifier) % 10000;
}
namespace red {
int code_fragment() { return 148; }
}  // namespace red
namespace blue {
int code_fragment() { return 875; }
}  // namespace blue
}  // namespace khan

// Secret knowledge of the Garcia family:
namespace garcia {
int bank_number_part(int secret_modifier) {
    int garcia_part{4'023};
    return (garcia_part * secret_modifier) % 10000;
}
namespace red {
int code_fragment() { return 118; }
}  // namespace red
namespace blue {
int code_fragment() { return 923; }
}  // namespace blue
}  // namespace garcia

// Enter your code below
namespace estate_executor {

// returns the assembled account number as an int.

// To get the correct number, you have to sum up the bank_number_part
// from each of the three families.
//

    int fam1,fam2,fam3,reds,blues;

    int assemble_account_number(int secret_modifier) {

        fam1 = zhang::bank_number_part(secret_modifier);
        fam2 = khan::bank_number_part(secret_modifier);
        fam3 = garcia::bank_number_part(secret_modifier);
        return fam1+fam2+fam3;
    }
//add all the blue and then all the red fragments. The resulting code is obtained by multiplying both sums
//
    int assemble_code() {

        reds = zhang::red::code_fragment() + khan::red::code_fragment() + garcia::red::code_fragment();
        blues = zhang::blue::code_fragment() + khan::blue::code_fragment() + garcia::blue::code_fragment();
        return reds * blues;

    }

}
