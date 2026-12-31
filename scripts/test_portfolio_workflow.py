import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock
import portfolio_workflow as w

def repo(name="NewProject",**kwargs):
    return dict(owner={"login":w.OWNER},name=name,private=False,visibility="public",fork=False,archived=False,disabled=False,
                topics=[w.READY],description="An original web app",language="JavaScript",pushed_at="2027-01-01T00:00:00Z",**kwargs)

class WorkflowTests(unittest.TestCase):
    def test_eligibility(self):
        self.assertTrue(w.eligible(repo()))
        for change in ({"private":True},{"visibility":"private"},{"fork":True},{"archived":True},{"disabled":True},{"topics":[]},{"name":w.PORTFOLIO},{"name":w.OWNER},{"owner":{"login":"someone-else"}}):
            self.assertFalse(w.eligible({**repo(),**change}))

    def test_review_new_and_repeat(self):
        r=repo()
        p=w.propose(r)
        self.assertEqual(p["technologies"],["JavaScript"])
        self.assertEqual(p["status"],"Project showcase")
        self.assertEqual(p["url"],w.project_url("NewProject"))
        self.assertEqual(len(list(w.candidates([r],[]))),1)
        self.assertEqual(list(w.candidates([r],[p])),[])
        self.assertEqual(len(list(w.candidates([{**r,"pushed_at":"2027-01-02T00:00:00Z"}],[p]))),1)

    def test_curated_details_preserved(self):
        old={**w.propose(repo()),"name":"My project","description":"My approved description","technologies":["React"],"category":"Web","featured":True}
        new=w.propose({**repo(),"description":"changed","pushed_at":"2027-01-02T00:00:00Z"},old)
        self.assertEqual(new["description"],old["description"])
        self.assertEqual(new["technologies"],old["technologies"])
        self.assertTrue(new["featured"])
        self.assertNotEqual(new["source_fingerprint"],old["source_fingerprint"])

    def test_secret_and_invalid_name(self):
        with self.assertRaises(w.WorkflowError):
            w.propose({**repo(),"description":"password: example-secret"})
        with self.assertRaises(w.WorkflowError):
            w.project_url("../bad")

    def test_pair_fail_closed_and_write(self):
        with tempfile.TemporaryDirectory() as tmp:
            a=Path(tmp)/"public.json";b=Path(tmp)/"src.json"
            data=[w.propose(repo())];a.write_text(json.dumps(data));b.write_text(json.dumps(data,indent=2))
            self.assertEqual(w.approved_projects(a,b),data)
            b.write_text("[]")
            with self.assertRaises(w.WorkflowError): w.approved_projects(a,b)
            self.assertEqual(json.loads(a.read_text()),data)
            w.write_projects(data,a,b)
            self.assertEqual(a.read_text(),b.read_text())
            b.unlink()
            w.write_projects(data,a,b)
            self.assertFalse(b.exists())

    def test_validate_duplicate_and_missing_fields(self):
        p=w.propose(repo())
        with self.assertRaises(w.WorkflowError):w.validate_projects([p,p])
        with self.assertRaises(w.WorkflowError):w.validate_projects([{"repo":"bad"}])

    def test_wait_for_live_not_draft_early(self):
        data=[w.propose(repo())]
        fetch=Mock(side_effect=[[],data])
        ticks=iter([0,0,0])
        pause=Mock()
        w.wait_for_live(data,w.SITE,600,fetch=fetch,now=lambda:next(ticks),sleep=pause)
        self.assertEqual(fetch.call_count,2)
        pause.assert_called_once()
        with self.assertRaises(w.WorkflowError):
            w.wait_for_live(data,w.SITE,0,fetch=lambda url:[],now=lambda:0,sleep=lambda _:None)

    def test_selected_project_and_no_redundant_drafts(self):
        p=w.propose(repo())
        self.assertEqual(w.select_projects([p],[]),[p])
        self.assertEqual(w.select_projects([p],[p]),[])
        self.assertEqual(w.select_projects([p],selected="newproject"),[p])
        with self.assertRaises(w.WorkflowError): w.select_projects([p],selected="unapproved")

    def test_conventional_draft(self):
        p=w.propose(repo())
        draft=w.linkedin_text(p,w.SITE,ai=lambda _:None)
        self.assertIn(w.SITE,draft)
        self.assertIn(w.project_url("NewProject"),draft)
        self.assertIn("Project showcase",draft)
        self.assertNotIn("production launch",draft)

    def test_wrong_site_rejected(self):
        with self.assertRaises(w.WorkflowError):
            w.site_url("https://example.com")

    def test_review_requests_questions(self):
        text=w.review_body("NewProject",False)
        self.assertIn("What is the project title",text)
        self.assertIn("Merge = approval",text)
        self.assertIn("No LinkedIn post is submitted automatically",text)

if __name__=="__main__":
    unittest.main()
